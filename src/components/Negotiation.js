// src/components/Negotiation.js
import React from 'react';
import '../styles/Negotiation.css';

const Negotiation = () => {
  return (
    <div className="negotiation-container">
      <h2>Negotiation</h2>
      <p>Leads who are in the negotiation phase of the sales process.</p>
      <div className="negotiation-details">
        <p><strong>Deals:</strong> 5</p>
        <p><strong>Revenue:</strong> ₹20,000</p>
      </div>
    </div>
  );
};

export default Negotiation;