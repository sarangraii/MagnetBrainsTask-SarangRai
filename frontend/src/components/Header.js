import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

/**
 * Header component with navigation and cart icon
 */
const Header = () => {
  const { totalItems } = useCart();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            E-Store
          </Link>
          <Link to="/cart" className="cart-icon">
            🛒 Cart
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;