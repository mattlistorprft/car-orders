import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="honda-logo">
            <span className="logo-text">HONDA</span>
          </div>
          <h1>Vehicle Orders Dashboard</h1>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-label">Total Orders</span>
            <span className="stat-value">6</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
