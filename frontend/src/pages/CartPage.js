import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Cart from '../components/Cart';

/**
 * Cart page component
 */
const CartPage = () => {
  const { items, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some products to get started!</p>
          <Link to="/" className="back-home-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="cart-page">
        <h1>Shopping Cart</h1>
        <Cart />
        
        <div className="cart-total">
          <h2>Total: ${totalPrice.toFixed(2)}</h2>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/checkout" className="checkout-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;