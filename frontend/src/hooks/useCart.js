import { useAuth } from './useAuth';
import { api } from '../utils/api';
import toast from 'react-hot-toast';

export const useCart = () => {
  const { cart, loadCart } = useAuth();

  const addToCart = async (productId, quantity = 1) => {
    try {
      const { user } = useAuth();
      if (!user) {
        toast.error('Please login first');
        return false;
      }
      await api.addToCart(productId, quantity);
      await loadCart();
      toast.success('Added to cart!');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to cart');
      return false;
    }
  };

  const removeFromCart = async (cartId) => {
    try {
      await api.removeFromCart(cartId);
      await loadCart();
      toast.success('Removed from cart');
      return true;
    } catch (error) {
      toast.error('Failed to remove from cart');
      return false;
    }
  };

  const updateQuantity = async (cartId, quantity) => {
    try {
      await api.updateCartQuantity(cartId, quantity);
      await loadCart();
      return true;
    } catch (error) {
      toast.error('Failed to update quantity');
      return false;
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    getTotalItems,
  };
};
