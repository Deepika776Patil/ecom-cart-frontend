// src/pages/Products.jsx
import React, { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart, toggleWishlist, wishlist } = useCart();

  // search state
  const [q, setQ] = useState("");

  useEffect(() => {
    const mock = [
      {
        _id: "p1",
        name: "Blue Cotton T-shirt",
        description: "Comfortable cotton tee for daily wear",
        price: 399,
        image:
          "https://media.istockphoto.com/id/1311574382/photo/blue-t-shirt-isolated-on-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=uS2yi-4geggsxPn-CWqOJsoAeezOPIQGjZPeHRwEIgk=",
        colors: ["Blue", "White", "Black"]
      },
      {
        _id: "p2",
        name: "Running Shoes",
        description: "Lightweight breathable running sneakers",
        price: 2499,
        image:
          "https://images.unsplash.com/photo-1562183241-b937e95585b6?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["Black", "Red", "Gray"]
      },
      {
        _id: "p3",
        name: "Wireless Earbuds",
        description: "Compact true wireless earbuds with mic",
        price: 1799,
        image:
          "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["White", "Black"]
      },
      {
        _id: "p4",
        name: "Casual Backpack",
        description: "20L water-resistant backpack for everyday use",
        price: 1299,
        image:
          "https://plus.unsplash.com/premium_photo-1723649902616-0dce94980e06?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["Olive", "Navy", "Black"]
      },
      {
        _id: "p5",
        name: "Smart Watch",
        description: "Heart-rate monitor, notifications, 2 day battery",
        price: 3199,
        image:
          "https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["Black", "Silver"]
      },
      {
        _id: "p6",
        name: "Formal Shirt",
        description: "Slim-fit cotton shirt suitable for office wear",
        price: 999,
        image:
          "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["White", "Light Blue", "Black"]
      },
      {
        _id: "p7",
        name: "Leather Wallet",
        description: "Genuine leather wallet with multiple card slots",
        price: 899,
        image:
          "https://images.unsplash.com/photo-1627123424574-724758594e93?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["Brown", "Black"]
      },
      {
        _id: "p8",
        name: "Sunglasses",
        description: "Polarized UV-protection sunglasses",
        price: 699,
        image:
          "https://images.unsplash.com/photo-1608539733292-190446b22b83?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["Black", "Tortoise"]
      },
      {
        _id: "p9",
        name: "Bluetooth Speaker",
        description: "Portable speaker with deep bass and 10W output",
        price: 1599,
        image:
          "https://images.unsplash.com/photo-1598034989845-48532781987e?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["Black", "Blue"]
      },
      {
        _id: "p10",
        name: "Denim Jeans",
        description: "Slim-straight stretch denim for comfortable fit",
        price: 1499,
        image:
          "https://images.unsplash.com/photo-1637069585336-827b298fe84a?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["Blue", "Dark Blue"]
      },
      {
        _id: "p11",
        name: "Gaming Mouse",
        description: "High-precision wired gaming mouse with RGB",
        price: 1299,
        image:
          "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["Black"]
      },
      {
        _id: "p12",
        name: "Cozy Hoodie",
        description: "Fleece hoodie, soft inside, warm and comfy",
        price: 1799,
        image:
          "https://images.unsplash.com/photo-1618333268181-5610c08b1bc2?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=800",
        colors: ["Gray", "Black", "Green"]
      }
    ];

    setProducts(mock);
  }, [setProducts]);

  // filtered list (memoized)
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        (p.description && p.description.toLowerCase().includes(term))
    );
  }, [products, q]);

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products (name or description)..."
          style={{ padding: 8, flex: 1, borderRadius: 8, border: "1px solid #ddd" }}
        />
        {q && <button onClick={() => setQ("")} style={{ padding: "8px 10px" }}>Clear</button>}
      </div>

      <h2 style={{ marginBottom: 12 }}>Available Products</h2>

      <div
        style={{
          display: "grid",
          gap: 20,
          marginTop: 12,
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))"
        }}
      >
        {filtered.map((p) => (
          <ProductCard
            key={p._id}
            product={p}
            onAdd={addToCart}
            onToggleWl={(prod) => toggleWishlist(prod)}
            isInWishlist={wishlist.some((w) => w._id === p._id)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ marginTop: 20, color: "#6b7280" }}>
          No products found for "{q}"
        </div>
      )}
    </div>
  );
}
