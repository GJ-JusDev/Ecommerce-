import { createContext, useState, useEffect, useCallback } from 'react';
import { api } from '../utils/api';
import toast from 'react-hot-toast';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Check if user is authenticated on app load
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = useCallback(async () => {
    try {
      setLoading(true);
      const storedToken = localStorage.getItem('token');
      if (!storedToken) {
        setUser(null);
        setToken(null);
        setLoading(false);
        return;
      }
      const res = await api.checkAuth();
      setUser(res.data?.user || null);
      setToken(storedToken);
      if (res.data?.user) {
        await loadCart();
      }
      setAuthError(null);
    } catch (error) {
      console.error('Auth check failed:', error);
      setUser(null);
      setToken(null);
      localStorage.removeItem('token');
      setAuthError(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCart = useCallback(async () => {
    try {
      const res = await api.getCart();
      setCart(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Failed to load cart:', error);
      setCart([]);
    }
  }, []);

  const login = useCallback(async (email, password) => {
    try {
      setAuthError(null);
      const res = await api.login(email, password);
      if (res.data?.token && res.data?.user) {
        localStorage.setItem('token', res.data.token);
        setToken(res.data.token);
        setUser(res.data.user);
        await loadCart();
        toast.success('Login successful!');
      }
      return res.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Login failed';
      setAuthError(errorMsg);
      toast.error(errorMsg);
      throw error;
    }
  }, [loadCart]);

  const register = useCallback(async (name, email, password) => {
    try {
      setAuthError(null);
      const res = await api.register(name, email, password);
      toast.success('Registration successful! Please login');
      return res.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Registration failed';
      setAuthError(errorMsg);
      toast.error(errorMsg);
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      localStorage.removeItem('token');
      setUser(null);
      setToken(null);
      setCart([]);
      setAuthError(null);
      toast.success('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      // Force logout on client side even if API fails
      localStorage.removeItem('token');
      setUser(null);
      setToken(null);
      setCart([]);
    }
  }, []);

  const addToCart = useCallback(
    async (productId, quantity = 1) => {
      if (!user) {
        setAuthError('Please login to add items to cart');
        throw new Error('Not authenticated');
      }
      await api.addToCart(productId, quantity);
      await loadCart();
    },
    [user, loadCart]
  );

  const value = {
    user,
    token,
    cart,
    loading,
    authError,
    checkAuth,
    login,
    register,
    logout,
    addToCart,
    loadCart,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};