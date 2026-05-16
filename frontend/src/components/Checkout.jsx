import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orderApi, paymentApi } from '../services/api';

const Checkout = ({ cart, clearCart }) => {
  const { user } = useAuth();
  const [method, setMethod] = useState('COD');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!user) {
      alert('Please login to place order');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      // 1. Create Order
      const orderRes = await orderApi.create({
        userId: user.id,
        items: cart.map(item => ({ foodId: item.foodId, quantity: item.quantity }))
      });

      const orderId = orderRes.data.id;

      // 2. Process Payment
      await paymentApi.process({
        orderId: orderId,
        method: method
      });

      clearCart();
      navigate('/success');
    } catch (err) {
      alert('Failed to place order: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem' }}>Checkout</h1>
      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Payment Method</h3>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <button 
            className={method === 'COD' ? 'btn-primary' : 'btn-outline'}
            onClick={() => setMethod('COD')}
            style={{ flex: 1 }}
          >
            Cash on Delivery
          </button>
          <button 
            className={method === 'BANKING' ? 'btn-primary' : 'btn-outline'}
            onClick={() => setMethod('BANKING')}
            style={{ flex: 1 }}
          >
            Banking
          </button>
        </div>
        
        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span>Order Total:</span>
            <span style={{ fontWeight: 'bold' }}>
              {cart.reduce((acc, item) => acc + item.price * item.quantity, 0).toLocaleString()}đ
            </span>
          </div>
          <button 
            onClick={handlePlaceOrder} 
            className="btn-primary" 
            style={{ width: '100%', padding: '1rem' }}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Place Order & Pay'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
