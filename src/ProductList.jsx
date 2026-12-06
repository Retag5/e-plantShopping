import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

// Builds a small plant picture (SVG) so every plant has a thumbnail
const plantImage = (color, pot) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#f1f8e9"/>
      <ellipse cx="100" cy="95" rx="22" ry="55" fill="${color}" transform="rotate(-35 100 95)"/>
      <ellipse cx="100" cy="95" rx="22" ry="55" fill="${color}" transform="rotate(35 100 95)"/>
      <ellipse cx="100" cy="90" rx="20" ry="58" fill="${color}"/>
      <path d="M60 140 H140 L130 190 H70 Z" fill="${pot}"/>
      <rect x="55" y="132" width="90" height="14" rx="4" fill="${pot}"/>
    </svg>`
  );

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: plantImage('#2e7d32', '#a1887f'), description: 'Produces oxygen at night, improving air quality.', cost: '$15' },
      { name: 'Spider Plant', image: plantImage('#43a047', '#8d6e63'), description: 'Filters formaldehyde and xylene from the air.', cost: '$12' },
      { name: 'Peace Lily', image: plantImage('#1b5e20', '#bcaaa4'), description: 'Removes mold spores and purifies the air.', cost: '$18' },
      { name: 'Boston Fern', image: plantImage('#388e3c', '#a1887f'), description: 'Adds humidity and removes toxins from the air.', cost: '$20' },
      { name: 'Rubber Plant', image: plantImage('#33691e', '#8d6e63'), description: 'Easy to care for and great at cleaning the air.', cost: '$17' },
      { name: 'Aloe Vera', image: plantImage('#558b2f', '#bcaaa4'), description: 'Purifies the air and soothes burns and cuts.', cost: '$14' },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: plantImage('#7e57c2', '#a1887f'), description: 'Calming scent used in aromatherapy.', cost: '$20' },
      { name: 'Jasmine', image: plantImage('#66bb6a', '#8d6e63'), description: 'Sweet fragrance that promotes relaxation.', cost: '$18' },
      { name: 'Rosemary', image: plantImage('#2e7d32', '#bcaaa4'), description: 'Fragrant herb that also improves concentration.', cost: '$15' },
      { name: 'Mint', image: plantImage('#00c853', '#a1887f'), description: 'Refreshing aroma, perfect for tea and cooking.', cost: '$12' },
      { name: 'Lemon Balm', image: plantImage('#9ccc65', '#8d6e63'), description: 'Citrus scent that helps reduce stress.', cost: '$14' },
      { name: 'Gardenia', image: plantImage('#2e7d32', '#bcaaa4'), description: 'Large white blooms with a rich fragrance.', cost: '$22' },
    ],
  },
  {
    category: 'Medicinal Plants',
    plants: [
      { name: 'Aloe Gel', image: plantImage('#689f38', '#a1887f'), description: 'Healing gel for skin irritations.', cost: '$16' },
      { name: 'Echinacea', image: plantImage('#ab47bc', '#8d6e63'), description: 'Known for boosting the immune system.', cost: '$19' },
      { name: 'Chamomile', image: plantImage('#fdd835', '#bcaaa4'), description: 'Calming flowers used for soothing tea.', cost: '$13' },
      { name: 'Peppermint', image: plantImage('#00bfa5', '#a1887f'), description: 'Helps with digestion and headaches.', cost: '$11' },
      { name: 'Calendula', image: plantImage('#fb8c00', '#8d6e63'), description: 'Bright flowers used in skin-care remedies.', cost: '$15' },
      { name: 'Holy Basil', image: plantImage('#2e7d32', '#bcaaa4'), description: 'Sacred herb valued in traditional medicine.', cost: '$17' },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  const calculateTotalQuantity = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    setShowCart(false);
    onHomeClick();
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  // Re-enable the button when the plant is no longer in the cart
  const isInCart = (plant) =>
    addedToCart[plant.name] && cartItems.some((item) => item.name === plant.name);

  return (
    <div>
      <div className="navbar">
        <div className="navbar-logo" onClick={handleHomeClick}>
          <h3>Paradise Nursery</h3>
          <i>Where Green Meets Serenity</i>
        </div>
        <div className="navbar-links">
          <a href="#home" onClick={handleHomeClick}>Home</a>
          <a href="#plants" onClick={handlePlantsClick}>Plants</a>
          <a href="#cart" onClick={handleCartClick} className="cart-link">
            <span className="cart-icon" role="img" aria-label="cart">🛒</span>
            <span className="cart_quantity_count">{calculateTotalQuantity()}</span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1 className="category-heading">{category.category}</h1>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <div className="product-title">{plant.name}</div>
                    <div className="product-description">{plant.description}</div>
                    <div className="product-cost">{plant.cost}</div>
                    <button
                      className="product-button"
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant)}
                    >
                      {isInCart(plant) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
