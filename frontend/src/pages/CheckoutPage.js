import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import Checkout from '../components/Checkout';

/**
 * Checkout page component
 */
const CheckoutPage = () => {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some products before checkout</p>
          <Link to="/" className="back-home-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="checkout-page">
        <Checkout />
      </div>
    </div>
  );
};

export default CheckoutPage;