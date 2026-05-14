import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Heart, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductCard({ product, onClick }) {
  const { user, addToCart } = useContext(AuthContext);
  const [isAdding, setIsAdding] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!user) {
      toast.error('Please login to add to cart');
      return;
    }
    try {
      setIsAdding(true);
      await addToCart(product.id);
      toast.success('Added to cart!');
    } catch (err) {
      toast.error('Failed to add to cart');
    } finally {
      setIsAdding(false);
    }
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  return (
    <div
      onClick={onClick}
      className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image_url || 'https://via.placeholder.com/300'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.is_hot === 1 && (
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              🔥 HOT SALE
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavorite}
          className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full transition-all"
        >
          <Heart
            size={18}
            className={isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-600'}
          />
        </button>

        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            {isAdding ? 'Adding...' : 'Quick Add'}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 flex-1 flex flex-col">
        <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold">
          {product.category}
        </p>
        <h3 className="font-semibold text-base mt-2 line-clamp-2 text-gray-900">
          {product.name}
        </h3>
        
        {/* Price and Button */}
        <div className="mt-auto pt-4 flex justify-between items-end gap-3">
          <span className="text-xl font-bold text-blue-600">
            ${parseFloat(product.price).toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="hidden sm:flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            <ShoppingCart size={16} />
            <span className="hidden md:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}