// src/components/Closed.js
import React from 'react';
import '../styles/Closed.css';

const Closed = () => {
  return (
    <div className="closed-container">
      <h2>Closed</h2>
      <p>Deals that have been closed successfully.</p>
      <div className="closed-details">
        <p><strong>Deals:</strong> 8</p>
        <p><strong>Revenue:</strong> ₹1,00,000</p>
      </div>
    </div>
  );
};

export default Closed;
