// src/components/CartItem.jsx
import React from "react";

export default function CartItem({ item, onRemove, onUpdateQty }) {
  return (
    <div style={{ borderBottom: "1px solid #eee", padding: 12, display: "flex", gap: 12, alignItems: "center" }}>
      <div style={{ width: 72, height: 72, overflow: "hidden", borderRadius: 8, flex: "0 0 72px" }}>
        <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700 }}>{item.name}</div>
        {item.size && <div style={{ color: "#6b7280", fontSize: 13 }}>Size: {item.size}</div>}
        {item.color && <div style={{ color: "#6b7280", fontSize: 13 }}>Color: {item.color}</div>}
        <div style={{ color: "#6b7280", fontSize: 13 }}>Price: ₹{item.price}</div>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input type="number" min="1" value={item.qty} onChange={(e) => onUpdateQty(item.id, Math.max(1, Number(e.target.value)))} style={{ width: 64, padding: 6, borderRadius: 6 }} />
        <div style={{ fontWeight: 700, minWidth: 80 }}>₹{(item.qty * item.price).toFixed(0)}</div>
        <button onClick={() => onRemove(item.id)} style={{ padding: "6px 10px", cursor: "pointer" }}>Remove</button>
      </div>
    </div>
  );
}
