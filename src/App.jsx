import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (
    <div className="app-container">
      <div className={`landing-page ${showProductList ? 'hidden' : ''}`} style={{ display: showProductList ? 'none' : 'flex' }}>
        <div className="landing-content">
          <div className="welcome-box">
            <h1>Welcome To Paradise Nursery</h1>
            <div className="divider"></div>
            <p className="tagline">Where Green Meets Serenity</p>
            <button className="landing-start-button" onClick={handleGetStartedClick}>
              Get Started
            </button>
          </div>
          <AboutUs />
        </div>
      </div>

      <div className={`product-list-container ${showProductList ? 'visible' : ''}`}>
        <ProductList onHomeClick={handleHomeClick} />
      </div>
    </div>
  );
}

export default App;
