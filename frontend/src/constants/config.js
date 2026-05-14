// API Configuration
export const API_CONFIG = {
  BASE_URL: 'http://localhost/ecom-backend/',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};

// Category Information
export const CATEGORIES = [
  { id: 1, label: 'T-Shirts', value: 'T-shirt', emoji: '👕' },
  { id: 2, label: 'Polos', value: 'Polo', emoji: '👔' },
  { id: 3, label: 'Long Sleeves', value: 'Long Sleeve', emoji: '🧥' },
  { id: 4, label: 'Pants', value: 'Pants', emoji: '👖' },
];

// Sorting Options
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

// Common Constants
export const CONSTANTS = {
  TAX_RATE: 0.1,
  SHIPPING_COST: 10,
  DEFAULT_PAGE_SIZE: 20,
  DEBOUNCE_DELAY: 500,
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Please log in to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'Resource not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  INVALID_INPUT: 'Please check your input and try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful! Welcome back.',
  LOGOUT_SUCCESS: 'Logged out successfully.',
  REGISTER_SUCCESS: 'Registration successful! Please log in.',
  ADD_TO_CART: 'Added to cart successfully!',
  REMOVE_FROM_CART: 'Removed from cart.',
  CHECKOUT_SUCCESS: '🎉 Order placed successfully! Thank you.',
};
