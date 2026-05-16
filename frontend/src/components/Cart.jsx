import React from 'react';
import { Link } from 'react-router-dom';

const Cart = ({ cart }) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h2>Your cart is empty</h2>
        <Link to="/" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'none' }}>Go to Menu</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem' }}>Your Cart</h1>
      <div className="card">
        {cart.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #e2e8f0' }}>
            <div>
              <h4 style={{ marginBottom: '0.25rem' }}>{item.name}</h4>
              <p style={{ color: 'var(--text-muted)' }}>{item.price.toLocaleString()}đ x {item.quantity}</p>
            </div>
            <div style={{ fontWeight: 'bold' }}>
              {(item.price * item.quantity).toLocaleString()}đ
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
          <span>Total:</span>
          <span style={{ color: 'var(--primary)' }}>{total.toLocaleString()}đ</span>
        </div>
        <Link to="/checkout" className="btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: '2rem', textDecoration: 'none' }}>Proceed to Checkout</Link>
      </div>
    </div>
  );
};

export default Cart;
