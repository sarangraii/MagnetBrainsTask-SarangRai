import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getOrder } from '../utils/api';

/**
 * Failure page component shown after failed payment
 */
const Failure = () => {
  const [searchParams] = useSearchParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const orderId = searchParams.get('order_id');

  useEffect(() => {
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
  }, [orderId]);

  return (
    <div className="container">
      <div className="status-page failure">
        <div className="status-icon">❌</div>
        <h1>Payment Failed</h1>
        <p>We're sorry, but your payment could not be processed.</p>
        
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
          </div>
        ) : null}

        <div style={{ marginTop: '2rem' }}>
          <p>Please try again or contact support if the problem persists.</p>
          <Link to="/checkout" className="checkout-btn" style={{ textDecoration: 'none', display: 'inline-block', marginRight: '1rem' }}>
            Try Again
          </Link>
          <Link to="/" className="back-home-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Failure;