import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import FoodList from './components/FoodList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Success from './components/Success';

const Navbar = ({ cartCount }) => {
  const { user, logout } = useAuth();
  return (
    <nav className="navbar">
      <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', textDecoration: 'none' }}>🍔 MiniFood</Link>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        {user ? (
          <>
            <span>Hi, {user.username}!</span>
            <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-main)' }}>Menu</Link>
            <Link to="/cart" style={{ textDecoration: 'none', color: 'var(--text-main)' }}>
              Cart <span className="cart-badge">{cartCount}</span>
            </Link>
            <button onClick={logout} className="btn-outline" style={{ padding: '0.5rem 1rem' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ textDecoration: 'none', color: 'var(--text-main)' }}>Login</Link>
            <Link to="/register" className="btn-primary" style={{ textDecoration: 'none', padding: '0.5rem 1rem' }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const AppContent = () => {
  const [cart, setCart] = useState([]);
  const addToCart = (food) => {
    setCart(prev => {
      const existing = prev.find(item => item.foodId === food.id);
      if (existing) {
        return prev.map(item => item.foodId === food.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { foodId: food.id, name: food.name, price: food.price, quantity: 1 }];
    });
  };

  const clearCart = () => setCart([]);

  return (
    <Router>
      <Navbar cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} />
      <div className="container">
        <Routes>
          <Route path="/" element={<FoodList addToCart={addToCart} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart cart={cart} />} />
          <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} />} />
          <Route path="/success" element={<Success />} />
        </Routes>
      </div>
    </Router>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
