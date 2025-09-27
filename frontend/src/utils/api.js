import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

/**
 * API utility functions
 */
const api = axios.create({
  baseURL: API_BASE_URL,
});

/**
 * Create Stripe checkout session
 */
export const createCheckoutSession = async (items, customerEmail) => {
  try {
    const response = await api.post('/stripe/create-checkout-session', {
      items,
      customerEmail,
    });
    return response.data;
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
};

/**
 * Get order details
 */
export const getOrder = async (orderId) => {
  try {
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching order:', error);
    throw error;
  }
};

export default api;