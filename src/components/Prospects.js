// src/components/Prospects.js
import React from 'react';
import '../styles/Prospects.css'; // Make sure the CSS file exists

const Prospects = () => {
  return (
    <div className="prospects">
      <h2>Prospects</h2>
      <p>New leads who are interested in your product or service.</p>
      <div className="prospects-details">
        <p><strong>Deals:</strong> 15</p>
        <p><strong>Revenue:</strong> ₹50,000</p>
      </div>
    </div>
  );
};

export default Prospects;
