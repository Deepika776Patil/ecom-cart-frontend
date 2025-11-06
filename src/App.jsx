// src/App.jsx
import React, { useState, useRef, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import { CartProvider, useCart } from "./context/CartContext";

function MiniCartDropdown({ open, items, onRemove }) {
  if (!open) return null;
  return (
    <div style={{
      position: "absolute",
      right: 12,
      top: 56,
      width: 320,
      background: "white",
      boxShadow: "0 10px 30px rgba(2,6,23,0.12)",
      borderRadius: 8,
      padding: 12,
      zIndex: 100
    }}>
      <h4 style={{ margin: "0 0 8px 0" }}>Cart</h4>
      {items.length === 0 ? <div>Your cart is empty.</div> : (
        <div style={{ maxHeight: 300, overflowY: "auto" }}>
          {items.map(it => (
            <div key={it.id} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
              <div style={{ width: 48, height: 48, overflow: "hidden", borderRadius: 6 }}>
                <img src={it.image} alt={it.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{it.name}</div>
                <div style={{ fontSize: 12, color: "#6b7280" }}>{it.size ? `Size: ${it.size}` : ""} {it.color ? ` • ${it.color}` : ""}</div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>₹{it.price} x {it.qty}</div>
              </div>
              <button onClick={() => onRemove(it.id)} style={{ padding: "6px 8px" }}>Remove</button>
            </div>
          ))}
          <div style={{ textAlign: "right", marginTop: 8, fontWeight: 700 }}>Total: ₹{items.reduce((s,i)=>s+i.price*i.qty,0)}</div>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <Link to="/cart"><button style={{ flex: 1, padding: "8px 10px" }}>View Cart</button></Link>
          </div>
        </div>
      )}
    </div>
  );
}

function Nav() {
  const { cart, wishlist, removeFromCart } = useCart();
  const cartCount = (cart.items || []).reduce((s, it) => s + (it.qty || 1), 0);
  const wlCount = (wishlist || []).length;
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Link to="/" style={{ fontWeight: 700, fontSize: 18 }}>Shoply</Link>
        <Link to="/">Products</Link>
        <Link to="/cart">Cart</Link>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div>❤ {wlCount}</div>

        <div ref={ref} style={{ position: "relative" }}>
          <button onClick={() => setOpen(o => !o)} style={{ padding: "8px 10px" }}>🛒 {cartCount}</button>
          <MiniCartDropdown open={open} items={cart.items || []} onRemove={removeFromCart} />
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Nav />
        <div style={{ padding: 12 }}>
          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
