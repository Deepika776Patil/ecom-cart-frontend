// src/components/ProductCard.jsx
import React, { useState, useMemo } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, onAdd, onToggleWl, isInWishlist }) {
  const SIZES = ["S", "M", "L", "XL", "XXL"];
  const { toggleWishlist } = useCart();
  const [size, setSize] = useState("");
  const [color, setColor] = useState(product.colors && product.colors[0] ? product.colors[0] : "");
  const [qty, setQty] = useState(1);

  const inWl = isInWishlist;

  const handleAdd = () => {
    // size required
    if (!size) {
      alert("Please select a size before adding to cart.");
      return;
    }
    // call provided onAdd (from Products) or context
    if (onAdd) onAdd(product, { size, color, qty });
  };

  return (
    <div style={{
      borderRadius: 12,
      overflow: "hidden",
      background: "white",
      boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
      display: "flex",
      flexDirection: "column",
      minHeight: 380
    }}>
      <div style={{ height: 200, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", background: "#f6f7fb" }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>

      <div style={{ padding: 14, display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
          <h3 style={{ margin: "0 0 8px 0", fontSize: 16 }}>{product.name}</h3>
          <button onClick={() => (onToggleWl ? onToggleWl(product) : toggleWishlist(product))} aria-label="wishlist" style={{ background: "transparent", border: "none", cursor: "pointer", color: inWl ? "#ef4444" : "#9ca3af", fontSize: 18 }}>
            {inWl ? "♥" : "♡"}
          </button>
        </div>

        <p style={{ margin: 0, color: "#6b7280", flex: 1 }}>{product.description}</p>

        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>₹{product.price}</div>
            <div style={{ color: "#9ca3af", fontSize: 12 }}>Inclusive of taxes</div>
          </div>

          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            <select value={size} onChange={(e) => setSize(e.target.value)} style={{ padding: 6, borderRadius: 6 }}>
              <option value="">Size</option>
              {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>

            {product.colors && product.colors.length > 0 && (
              <select value={color} onChange={(e) => setColor(e.target.value)} style={{ padding: 6, borderRadius: 6 }}>
                {product.colors.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            )}

            <input type="number" min="1" value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value)))} style={{ width: 64, padding: 6, borderRadius: 6 }} />

            <button onClick={handleAdd} style={{ background: "linear-gradient(90deg,#1f6feb,#0ea5e9)", color: "white", border: "none", padding: "8px 12px", borderRadius: 8, cursor: "pointer" }}>
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
