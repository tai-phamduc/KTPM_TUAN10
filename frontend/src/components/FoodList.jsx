import React, { useEffect, useState } from 'react';
import { foodApi } from '../services/api';

const FoodList = ({ addToCart }) => {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    foodApi.getAll().then(res => setFoods(res.data));
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Our Menu</h1>
      <div className="grid">
        {foods.map(food => (
          <div key={food.id} className="card">
            <div style={{ background: '#f1f5f9', height: '150px', borderRadius: '0.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
              {food.category === 'DRINK' ? '🥤' : food.category === 'RICE' ? '🍚' : '🍲'}
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>{food.name}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>{food.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--primary)' }}>{food.price.toLocaleString()}đ</span>
              <button onClick={() => addToCart(food)} className="btn-primary" style={{ padding: '0.5rem 1rem' }}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodList;
