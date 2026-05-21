import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle responses
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getCurrentUser: () => apiClient.get('/auth/me'),
};

// Menu API
export const menuAPI = {
  getMenu: () => apiClient.get('/menu'),
  getMenuById: (id) => apiClient.get(`/menu/${id}`),
  createMenuItem: (data) => apiClient.post('/menu', data),
  updateMenuItem: (id, data) => apiClient.put(`/menu/${id}`, data),
  deleteMenuItem: (id) => apiClient.delete(`/menu/${id}`),
  toggleAvailability: (id) => apiClient.patch(`/menu/${id}/toggle`),
};

// Orders API
export const ordersAPI = {
  createOrder: (data) => apiClient.post('/orders', data),
  getOrders: () => apiClient.get('/orders'),
  getOrderById: (id) => apiClient.get(`/orders/${id}`),
  updateOrderStatus: (id, data) => apiClient.put(`/orders/${id}/status`, data),
  getDashboardStats: () => apiClient.get('/orders/admin/stats'),
};

// Coupons API
export const couponsAPI = {
  verifyCoupon: (data) => apiClient.post('/coupons/verify', data),
  markCouponAsUsed: (data) => apiClient.post('/coupons/mark-used', data),
  getCoupons: () => apiClient.get('/coupons'),
  getUserCoupons: () => apiClient.get('/coupons/user/my-coupons'),
};

// Offers API
export const offersAPI = {
  getOffers: () => apiClient.get('/offers'),
  getActiveOffers: () => apiClient.get('/offers/active'),
  validateOffer: (data) => apiClient.post('/offers/validate', data),
  createOffer: (data) => apiClient.post('/offers', data),
  updateOffer: (id, data) => apiClient.put(`/offers/${id}`, data),
  deleteOffer: (id) => apiClient.delete(`/offers/${id}`),
};

export default apiClient;
