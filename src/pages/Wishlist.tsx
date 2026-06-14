import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import { formatPriceINR } from '../utils/currency';
import { useAppStore } from '../store/useAppStore';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useAppStore();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="py-20">
            <Heart className="w-24 h-24 text-neutral-300 dark:text-neutral-600 mx-auto mb-8" />
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">
              Your Wishlist is Empty
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 max-w-md mx-auto">
              Discover amazing anime merchandise and add items to your wishlist to save them for later.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center px-8 py-3 bg-accent-600 hover:bg-accent-700 text-white font-semibold rounded-lg transition-colors duration-200"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Your Wishlist
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved for later
          </p>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlist.map((item) => (
            <div key={item.id} className="group bg-neutral-50 dark:bg-neutral-800 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 hover:border-accent-300 dark:hover:border-accent-600 transition-all duration-200 hover:shadow-lg">
              
              {/* Product Image */}
              <Link to={`/products/${item.product.slug}`} className="block relative overflow-hidden">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-full h-64 object-contain bg-white dark:bg-neutral-700 group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Remove from Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    removeFromWishlist(item.product.id);
                  }}
                  className="absolute top-3 right-3 p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200"
                  title="Remove from Wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </Link>

              {/* Product Info */}
              <div className="p-6">
                <div className="mb-4">
                  <span className="text-xs font-medium text-accent-600 dark:text-accent-400 uppercase tracking-wide">
                    {item.product.category.name}
                  </span>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mt-1 line-clamp-2">
                    {item.product.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-neutral-900 dark:text-white">
                      {formatPriceINR(item.product.price)}
                    </span>
                    {item.product.originalPrice && (
                      <span className="text-sm text-neutral-500 dark:text-neutral-400 line-through ml-2">
                        ${item.product.originalPrice}
                      </span>
                    )}
                  </div>
                  
                  <button
                    onClick={() => addToCart(item.product)}
                    className="flex items-center space-x-2 px-4 py-2 bg-accent-600 hover:bg-accent-700 text-white text-sm font-semibold rounded-lg transition-colors duration-200"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
