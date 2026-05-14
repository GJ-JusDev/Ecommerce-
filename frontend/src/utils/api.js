import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/';

const apiClient = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token to headers
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const api = {
  // Auth endpoints
  checkAuth: () => apiClient.get('auth/me'),
  login: (email, password) => apiClient.post('auth/login', { email, password }),
  register: (name, email, password) => apiClient.post('auth/register', { name, email, password }),
  logout: () => apiClient.get('auth/logout'),

  // Product endpoints
  getProducts: (filters = {}) => apiClient.get('products', { params: filters }),
  getProduct: (id) => apiClient.get(`products/${id}`),
  createProduct: (data) => apiClient.post('products', data),
  updateProduct: (id, data) => apiClient.put(`products/${id}`, data),
  deleteProduct: (id) => apiClient.delete(`products/${id}`),

  // Cart endpoints
  getCart: () => apiClient.get('cart'),
  addToCart: (productId, quantity = 1) => 
    apiClient.post('cart/add', { productId, quantity }),
  removeFromCart: (productId) => apiClient.post('cart/remove', { productId }),
  updateCartQuantity: (productId, quantity) => 
    apiClient.post('cart/update-quantity', { productId, quantity }),
  clearCart: () => apiClient.post('cart/clear'),

  // Order endpoints
  checkout: (shippingAddress) => apiClient.post('orders/checkout', { shippingAddress }),
  getOrders: () => apiClient.get('orders'),
  getOrder: (id) => apiClient.get(`orders/${id}`),

  // User endpoints
  getUserProfile: () => apiClient.get('users/profile'),
  updateUserProfile: (data) => apiClient.put('users/profile', data),
  changePassword: (data) => apiClient.post('users/change-password', data),

  // Admin endpoints
  getAdminUsers: () => apiClient.get('admin/users'),
  getAdminProducts: () => apiClient.get('admin/products'),
  getAdminOrders: () => apiClient.get('admin/orders'),
  updateOrderStatus: (id, data) => apiClient.put(`admin/orders/${id}`, data),
  updateUserRole: (id, role) => apiClient.put(`admin/users/${id}/role`, { role }),
  getAdminStats: () => apiClient.get('admin/stats'),
};

export default apiClient;
