import React from 'react';
import { useCart } from '../context/CartContext';

/**
 * Cart component to display cart items
 */
const Cart = () => {
  const { items, updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Add some products to get started!</p>
      </div>
    );
  }

  return (
    <div className="cart-items">
      {items.map(item => (
        <div key={item.id} className="cart-item">
          <div className="item-info">
            <h3>{item.name}</h3>
            <p>${item.price.toFixed(2)} each</p>
          </div>
          <div className="quantity-controls">
            <button 
              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
              className="quantity-btn"
            >
              -
            </button>
            <span>Qty: {item.quantity}</span>
            <button 
              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
              className="quantity-btn"
            >
              +
            </button>
            <button 
              onClick={() => removeFromCart(item.id)}
              className="remove-btn"
            >
              Remove
            </button>
          </div>
          <div className="item-total">
            ${(item.price * item.quantity).toFixed(2)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cart;