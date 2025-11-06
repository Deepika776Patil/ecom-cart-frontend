// src/pages/Cart.jsx
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { cart, wishlist, updateQty, removeFromCart, clearCart, removeFromWishlist, moveFromWishlistToCart } = useCart();
  const [customer, setCustomer] = useState({ name: "", email: "" });
  const [address, setAddress] = useState({
    line1: "",
    line2: "",
    city: "",
    postal: "",
    phone: ""
  });
  const [receipt, setReceipt] = useState(null);
  const [wlChoice, setWlChoice] = useState({ product: null, size: "", color: "", qty: 1 });

  const handleCheckout = () => {
    // basic validation
    if (!cart.items.length) return alert("Cart is empty");
    if (!customer.name.trim() || !customer.email.trim()) return alert("Please enter your name and email");
    if (!address.line1.trim() || !address.city.trim() || !address.postal.trim() || !address.phone.trim()) {
      return alert("Please provide full delivery address (line1, city, postal code, phone).");
    }

    const receiptMock = {
      total: cart.total,
      timestamp: new Date().toLocaleString(),
      items: cart.items.map(it => ({ name: it.name, qty: it.qty, price: it.price, size: it.size, color: it.color })),
      customer,
      deliveryAddress: address
    };
    setReceipt(receiptMock);
    clearCart();
  };

  const startMoveToCart = (product) => {
    setWlChoice({ product, size: product.colors && product.colors[0] ? product.colors[0] : "", color: product.colors && product.colors[0] ? product.colors[0] : "", qty: 1 });
  };

  const confirmMove = () => {
    if (!wlChoice.size) return alert("Please choose a size");
    moveFromWishlistToCart(wlChoice.product, { size: wlChoice.size, color: wlChoice.color, qty: wlChoice.qty });
    setWlChoice({ product: null, size: "", color: "", qty: 1 });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Cart</h2>
      {cart.items.length === 0 ? <p>Your cart is empty.</p> : (
        <div>
          {cart.items.map(it => <CartItem key={it.id} item={it} onRemove={removeFromCart} onUpdateQty={updateQty} />)}
          <h3 style={{ marginTop: 12 }}>Total: ₹{cart.total}</h3>
        </div>
      )}

      <div style={{ marginTop: 18 }}>
        <h4>Checkout (Customer)</h4>
        <input placeholder="Name" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} style={{ marginRight: 8, padding: 6 }} />
        <input placeholder="Email" value={customer.email} onChange={(e) => setCustomer({ ...customer, email: e.target.value })} style={{ marginRight: 8, padding: 6 }} />
      </div>

      <div style={{ marginTop: 18 }}>
        <h4>Delivery Address</h4>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <input placeholder="Address line 1 *" value={address.line1} onChange={e => setAddress({ ...address, line1: e.target.value })} style={{ padding: 8 }} />
          <input placeholder="Address line 2" value={address.line2} onChange={e => setAddress({ ...address, line2: e.target.value })} style={{ padding: 8 }} />
          <input placeholder="City *" value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} style={{ padding: 8 }} />
          <input placeholder="Postal / ZIP *" value={address.postal} onChange={e => setAddress({ ...address, postal: e.target.value })} style={{ padding: 8 }} />
          <input placeholder="Phone *" value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} style={{ padding: 8 }} />
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={handleCheckout} disabled={!cart.items.length} style={{ padding: "8px 12px", borderRadius: 6 }}>Place Order</button>
      </div>

      {receipt && (
        <div style={{ marginTop: 16, border: "1px solid #2ecc71", padding: 12, borderRadius: 6 }}>
          <h3>Receipt</h3>
          <div>Total: ₹{receipt.total}</div>
          <div>Time: {receipt.timestamp}</div>
          <div>Customer: {receipt.customer.name} ({receipt.customer.email})</div>
          <div style={{ marginTop: 8 }}>
            <strong>Delivery Address:</strong>
            <div>{receipt.deliveryAddress.line1}</div>
            {receipt.deliveryAddress.line2 && <div>{receipt.deliveryAddress.line2}</div>}
            <div>{receipt.deliveryAddress.city} — {receipt.deliveryAddress.postal}</div>
            <div>Phone: {receipt.deliveryAddress.phone}</div>
          </div>
          <ul style={{ marginTop: 8 }}>
            {receipt.items.map((it, idx) => <li key={idx}>{it.name} {it.size ? `- ${it.size}` : ""} {it.color ? `(${it.color})` : ""} x {it.qty} @ ₹{it.price}</li>)}
          </ul>
        </div>
      )}

      <div style={{ marginTop: 24 }}>
        <h4>Your Wishlist</h4>
        {wishlist.length === 0 ? <p>Wishlist is empty.</p> : (
          <div>
            {wishlist.map(p => (
              <div key={p._id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 8, borderBottom: "1px solid #eee" }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{p.name}</div>
                  <div style={{ color: "#6b7280" }}>₹{p.price}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => startMoveToCart(p)}>Move to cart</button>
                  <button onClick={() => removeFromWishlist(p._id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {wlChoice.product && (
        <div style={{ marginTop: 18, padding: 12, border: "1px solid #ddd", borderRadius: 8 }}>
          <h4>Move "{wlChoice.product.name}" to cart</h4>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
            <select value={wlChoice.size} onChange={(e) => setWlChoice({ ...wlChoice, size: e.target.value })} style={{ padding: 6 }}>
              <option value="">Select size</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
              <option value="XXL">XXL</option>
            </select>

            <select value={wlChoice.color} onChange={(e) => setWlChoice({ ...wlChoice, color: e.target.value })} style={{ padding: 6 }}>
              {(wlChoice.product.colors || []).map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <input type="number" min="1" value={wlChoice.qty} onChange={(e) => setWlChoice({ ...wlChoice, qty: Math.max(1, Number(e.target.value)) })} style={{ width: 72, padding: 6 }} />

            <button onClick={confirmMove} style={{ padding: "8px 10px" }}>Confirm</button>
            <button onClick={() => setWlChoice({ product: null, size: "", color: "", qty: 1 })}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
