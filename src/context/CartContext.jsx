// src/context/CartContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

const LOCAL_CART_KEY = "ecom_cart_v1";
const LOCAL_WL_KEY = "ecom_wl_v1";

const calcTotal = (items) => items.reduce((s, it) => s + (it.qty || 1) * (it.price || 0), 0);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const rawCart = localStorage.getItem(LOCAL_CART_KEY);
      const rawWl = localStorage.getItem(LOCAL_WL_KEY);
      const parsedCart = rawCart ? JSON.parse(rawCart) : { items: [] };
      const parsedWl = rawWl ? JSON.parse(rawWl) : [];
      setCart({ items: parsedCart.items || [], total: calcTotal(parsedCart.items || []) });
      setWishlist(parsedWl);
    } catch (e) {
      console.error("Failed to load local state", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const persistCart = (items) => {
    localStorage.setItem(LOCAL_CART_KEY, JSON.stringify({ items }));
    setCart({ items, total: calcTotal(items) });
  };
  const persistWl = (wl) => {
    localStorage.setItem(LOCAL_WL_KEY, JSON.stringify(wl));
    setWishlist(wl);
  };

  const addToCart = (product, opts = {}) => {
    const size = opts.size ?? null;
    const color = opts.color ?? null;
    const qty = Math.max(1, Number(opts.qty ?? 1));

    setCart((prev) => {
      const items = [...(prev.items || [])];
      const matchIdx = items.findIndex((it) => it.productId === product._id && (it.size ?? null) === size && (it.color ?? null) === color);
      if (matchIdx >= 0) {
        items[matchIdx] = { ...items[matchIdx], qty: items[matchIdx].qty + qty };
      } else {
        items.push({
          id: `${product._id}-${size ?? "nosize"}-${color ?? "nocolor"}-${Date.now()}`,
          productId: product._id,
          name: product.name,
          price: product.price,
          size,
          color,
          qty,
          image: product.image
        });
      }
      persistCart(items);
      return { items, total: calcTotal(items) };
    });
  };

  const updateQty = (cartItemId, newQty) => {
    setCart((prev) => {
      const items = (prev.items || []).map((it) => it.id === cartItemId ? { ...it, qty: Math.max(1, Number(newQty)) } : it);
      persistCart(items);
      return { items, total: calcTotal(items) };
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => {
      const items = (prev.items || []).filter((it) => it.id !== cartItemId);
      persistCart(items);
      return { items, total: calcTotal(items) };
    });
  };

  const clearCart = () => {
    persistCart([]);
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p._id === product._id);
      const wl = exists ? prev.filter((p) => p._id !== product._id) : [...prev, { _id: product._id, name: product.name, price: product.price, image: product.image, colors: product.colors || [] }];
      persistWl(wl);
      return wl;
    });
  };

  const removeFromWishlist = (productId) => {
    const wl = (wishlist || []).filter((p) => p._id !== productId);
    persistWl(wl);
  };

  // Move wishlist item to cart: requires size/color selection — opts can be provided
  const moveFromWishlistToCart = (product, opts = {}) => {
    // Add to cart then remove from wishlist
    addToCart(product, opts);
    removeFromWishlist(product._id);
  };

  return (
    <CartContext.Provider value={{
      cart, wishlist, loading,
      addToCart, updateQty, removeFromCart, clearCart,
      toggleWishlist, removeFromWishlist, moveFromWishlistToCart
    }}>
      {children}
    </CartContext.Provider>
  );
};
