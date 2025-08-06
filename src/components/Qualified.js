// src/components/Qualified.js
import React from 'react';
import '../styles/Qualified.css';

const Qualified = () => {
  return (
    <div className="qualified-container">
      <h2>Qualified</h2>
      <p>Leads that have been qualified and show potential.</p>
      <div className="qualified-details">
        <p><strong>Deals:</strong> 10</p>
        <p><strong>Revenue:</strong> ₹30,000</p>
      </div>
    </div>
  );
};

export default Qualified;