import React from 'react';
import { Link } from 'react-router-dom';

const Success = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '6rem' }}>
      <div style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>✅</div>
      <h1 style={{ marginBottom: '1rem' }}>Order Placed Successfully!</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Your food is being prepared and will be delivered soon.</p>
      <Link to="/" className="btn-primary" style={{ textDecoration: 'none', padding: '1rem 2rem' }}>Back to Menu</Link>
    </div>
  );
};

export default Success;
