import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getOrder } from '../utils/api';

/**
 * Success page component shown after successful payment
 */
const Success = () => {
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const sessionId = searchParams.get('session_id');
  const orderId = searchParams.get('order_id');

  useEffect(() => {
    // Clear cart on successful payment
    clearCart();
    
    // Fetch order details
    if (orderId) {
      getOrder(orderId)
        .then(orderData => {
          setOrder(orderData);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching order:', error);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [orderId, clearCart]);

  return (
    <div className="container">
      <div className="status-page success">
        <div className="status-icon">✅</div>
        <h1>Payment Successful!</h1>
        <p>Thank you for your purchase!</p>
        
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading order details...</p>
          </div>
        ) : order ? (
          <div className="order-details" style={{ textAlign: 'left', maxWidth: '500px', margin: '2rem auto', background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px' }}>
            <h3>Order Details</h3>
            <p><strong>Order ID:</strong> {order.orderId}</p>
            <p><strong>Email:</strong> {order.customerEmail}</p>
            <p><strong>Total:</strong> ${order.totalAmount.toFixed(2)}</p>
            <p><strong>Status:</strong> {order.paymentStatus}</p>
            <div style={{ marginTop: '1rem' }}>
              <h4>Items:</h4>
              {order.items.map(item => (
                <div key={item.id} style={{ marginBottom: '0.5rem' }}>
                  {item.name} x {item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p>Order details unavailable</p>
        )}

        <Link to="/" className="back-home-btn">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default Success;