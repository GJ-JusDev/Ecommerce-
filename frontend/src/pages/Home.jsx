import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import LoadingSpinner from '../components/LoadingSpinner';
import { api } from '../utils/api';
import { ArrowRight, Zap, TrendingUp, Heart } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await api.getProducts();
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };

  const hotSales = products.filter(p => p.is_hot === 1);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                Premium Men's Fashion
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-md">
                Discover our curated collection of quality T-shirts, Polos, Long Sleeves & Pants built for comfort and style.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/shop')}
                  className="flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Shop Now
                  <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => navigate('/shop?hot=1')}
                  className="flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  🔥 Hot Sales
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="text-8xl animate-bounce">👔</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Zap className="text-blue-600" size={32} />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-gray-900">10K+</p>
              <p className="text-gray-600 text-sm">Products</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <TrendingUp className="text-blue-600" size={32} />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-gray-900">50K+</p>
              <p className="text-gray-600 text-sm">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Heart className="text-blue-600" size={32} />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-gray-900">99%</p>
              <p className="text-gray-600 text-sm">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hot Sale Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              🔥 Hot Sale This Week
            </h2>
            <p className="text-gray-600 mt-2">Limited time offers - Grab them before they're gone!</p>
          </div>
          <button
            onClick={() => navigate('/shop')}
            className="hidden sm:flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
          >
            View All
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {loading ? (
            Array(8).fill(0).map((_, i) => <ProductCardSkeleton key={i} />)
          ) : hotSales.length > 0 ? (
            hotSales.slice(0, 8).map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => navigate(`/shop?product=${product.id}`)}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500">No hot sale products available</p>
            </div>
          )}
        </div>
      </div>

      {/* Categories Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Shop by Category</h2>
            <p className="text-gray-600">Find exactly what you're looking for</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map(cat => (
              <div
                key={cat.id}
                onClick={() => navigate(`/shop?category=${cat.value}`)}
                className="group bg-white rounded-2xl p-8 text-center hover:shadow-lg cursor-pointer transition-all duration-300 hover:scale-105"
              >
                <div className="text-5xl md:text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">
                  {cat.emoji}
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                  {cat.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-blue-100 mb-8">Get exclusive deals and updates delivered to your inbox</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const categories = [
  { id: 1, label: 'T-Shirts', value: 'T-shirt', emoji: '👕' },
  { id: 2, label: 'Polos', value: 'Polo', emoji: '👔' },
  { id: 3, label: 'Long Sleeves', value: 'Long Sleeve', emoji: '🧥' },
  { id: 4, label: 'Pants', value: 'Pants', emoji: '👖' },
];