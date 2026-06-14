import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { products, categories } from '../data/products';
import { formatPriceINR } from '../utils/currency';
import { useAppStore } from '../store/useAppStore';
import { Filter, Grid, List, Star, Heart, ShoppingCart } from 'lucide-react';
import type { Product, FilterOptions } from '../types';

const Products = () => {
  const [searchParams] = useSearchParams();
  const { addToCart, addToWishlist, isInWishlist } = useAppStore();
  
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    categories: [],
    priceRange: [0, 500],
    rating: 0,
    inStock: false,
    onSale: false,
    tags: [],
    sortBy: 'name',
    sortOrder: 'asc'
  });

  const searchQuery = searchParams.get('search') || '';

  // Animate product grid on data change
  useEffect(() => {
    gsap.fromTo(
      '.product-card-anim',
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.03, ease: 'power2.out' }
    );
  }, [filteredProducts, viewMode]);

  useEffect(() => {
    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product =>
        filters.categories.includes(product.category.slug)
      );
    }

    // Price filter
    filtered = filtered.filter(product =>
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.rating);
    }

    // Stock filter
    if (filters.inStock) {
      filtered = filtered.filter(product => product.stock > 0);
    }

    // Sale filter
    if (filters.onSale) {
      filtered = filtered.filter(product => product.isOnSale);
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (filters.sortBy) {
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'rating':
          comparison = a.rating - b.rating;
          break;
        case 'newest':
          comparison = a.isNew ? -1 : 1;
          break;
        case 'popularity':
          comparison = a.reviewCount - b.reviewCount;
          break;
        default:
          comparison = a.name.localeCompare(b.name);
      }

      return filters.sortOrder === 'desc' ? -comparison : comparison;
    });

    setFilteredProducts(filtered);
  }, [searchQuery, filters]);

  // Keep URL in sync with active filters (basic subset to avoid long URLs)
  useEffect(() => {
    const sp = new URLSearchParams(searchParams);
    if (filters.categories.length) sp.set('cat', filters.categories.join(',')); else sp.delete('cat');
    sp.set('max', String(filters.priceRange[1]));
    if (filters.rating) sp.set('rating', String(filters.rating)); else sp.delete('rating');
    sp.set('sort', `${filters.sortBy}-${filters.sortOrder}`);
    // Avoid infinite loops by only updating if changed
    const next = sp.toString();
    if (next !== searchParams.toString()) {
      window.history.replaceState({}, '', `${location.pathname}?${next}`);
    }
  }, [filters]);

  const formatPrice = (price: number) => {
    return formatPriceINR(price);
  };

  const ProductCard = ({ product }: { product: Product }) => {
    return (
      <div className="product-card-anim bg-white dark:bg-dark-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-200 dark:border-dark-700 hover:border-anime-300 dark:hover:border-anime-600">
        <div className="relative">
          <Link to={`/products/${product.slug}`} className="block relative overflow-hidden rounded-t-2xl">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-56 sm:h-64 md:h-72 object-contain bg-gray-50 dark:bg-dark-700 transition-transform duration-300 group-hover:scale-105"
            />
            {product.isOnSale && product.discount && (
              <span className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                -{product.discount}%
              </span>
            )}
          </Link>
          
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <button
              onClick={() => addToWishlist(product)}
              className={`p-2 rounded-full transition-all duration-200 ${
                isInWishlist(product.id) 
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg' 
                  : 'bg-white/90 dark:bg-dark-800/90 text-gray-600 dark:text-dark-300 hover:bg-red-500 hover:text-white shadow-md'
              }`}
            >
              <Heart size={16} />
            </button>
          </div>
          
          {product.isNew && (
            <span className="absolute top-3 right-16 bg-gradient-to-r from-anime-500 to-accent-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              New
            </span>
          )}
        </div>
        
        <div className="p-4">
          <Link to={`/products/${product.slug}`}>
            <h3 className="font-semibold mb-2 line-clamp-2 text-gray-900 dark:text-dark-100 hover:text-anime-600 dark:hover:text-anime-400 transition-colors">{product.name}</h3>
          </Link>
          <p className="text-sm text-gray-600 dark:text-dark-400 mb-2 line-clamp-2">
            {product.shortDescription}
          </p>
          
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={`${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300 dark:text-dark-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 dark:text-dark-400 ml-1">
              ({product.reviewCount})
            </span>
          </div>
          
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg text-gray-900 dark:text-dark-100">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 dark:text-dark-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className={`text-sm font-medium ${
              product.stock > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>
          
          <button
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className="w-full px-4 py-2 bg-gradient-to-r from-anime-500 to-accent-500 hover:from-anime-600 hover:to-accent-600 text-white font-semibold rounded-xl shadow-anime hover:shadow-anime-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            <ShoppingCart size={16} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-32 bg-gray-50 dark:bg-dark-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-dark-100">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'All Products'}
          </h1>
          <p className="text-lg text-gray-600 dark:text-dark-400">
            Showing <span className="font-semibold text-anime-600 dark:text-anime-400">{filteredProducts.length}</span> products
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-lg border border-gray-200 dark:border-dark-700 p-6 sticky top-32">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-100">Filters</h3>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden p-2 text-gray-600 dark:text-dark-300 hover:text-anime-500 dark:hover:text-anime-400 transition-colors"
                >
                  <Filter size={20} />
                </button>
              </div>

              <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                {/* Categories */}
                <div>
                  <h4 className="font-medium mb-3 text-gray-900 dark:text-dark-100">Categories</h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category.id} className="flex items-center cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={filters.categories.includes(category.slug)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFilters(prev => ({
                                ...prev,
                                categories: [...prev.categories, category.slug]
                              }));
                            } else {
                              setFilters(prev => ({
                                ...prev,
                                categories: prev.categories.filter(c => c !== category.slug)
                              }));
                            }
                          }}
                          className="mr-3 accent-anime-500"
                        />
                        <span className="text-sm text-gray-700 dark:text-dark-300 group-hover:text-anime-500 dark:group-hover:text-anime-400 transition-colors">{category.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h4 className="font-medium mb-3 text-gray-900 dark:text-dark-100">Price Range</h4>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={filters.priceRange[1]}
                      onChange={(e) => setFilters(prev => ({
                        ...prev,
                        priceRange: [0, parseInt(e.target.value)]
                      }))}
                      className="w-full accent-anime-500"
                    />
                    <div className="flex justify-between text-sm text-gray-600 dark:text-dark-400">
                      <span>$0</span>
                      <span className="font-medium text-anime-600 dark:text-anime-400">${filters.priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <h4 className="font-medium mb-3 text-gray-900 dark:text-dark-100">Minimum Rating</h4>
                  <div className="space-y-2">
                    {[4, 3, 2, 1].map((rating) => (
                      <label key={rating} className="flex items-center cursor-pointer group">
                        <input
                          type="radio"
                          name="rating"
                          checked={filters.rating === rating}
                          onChange={() => setFilters(prev => ({ ...prev, rating }))}
                          className="mr-3 accent-anime-500"
                        />
                        <div className="flex items-center">
                          {[...Array(rating)].map((_, i) => (
                            <Star key={i} size={14} className="text-yellow-400 fill-current" />
                          ))}
                          <span className="text-sm ml-1">& up</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Other Filters */}
                <div className="space-y-3">
                  <label className="flex items-center cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={filters.inStock}
                      onChange={(e) => setFilters(prev => ({ ...prev, inStock: e.target.checked }))}
                      className="mr-3 accent-anime-500"
                    />
                    <span className="text-sm text-gray-700 dark:text-dark-300 group-hover:text-anime-500 dark:group-hover:text-anime-400 transition-colors">In Stock Only</span>
                  </label>
                  
                  <label className="flex items-center cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={filters.onSale}
                      onChange={(e) => setFilters(prev => ({ ...prev, onSale: e.target.checked }))}
                      className="mr-3 accent-anime-500"
                    />
                    <span className="text-sm text-gray-700 dark:text-dark-300 group-hover:text-anime-500 dark:group-hover:text-anime-400 transition-colors">On Sale</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* View Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <select
                  value={`${filters.sortBy}-${filters.sortOrder}`}
                  onChange={(e) => {
                    const [sortBy, sortOrder] = e.target.value.split('-') as [string, 'asc' | 'desc'];
                    setFilters(prev => ({ ...prev, sortBy: sortBy as any, sortOrder }));
                  }}
                  className="px-4 py-2 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-xl text-gray-900 dark:text-dark-100 focus:ring-2 focus:ring-anime-500 focus:border-anime-500 transition-colors"
                >
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Highest Rated</option>
                  <option value="newest-desc">Newest First</option>
                  <option value="popularity-desc">Most Popular</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-xl transition-all duration-200 ${
                    viewMode === 'grid' 
                      ? 'bg-gradient-to-r from-anime-500 to-accent-500 text-white shadow-anime' 
                      : 'bg-white dark:bg-dark-800 text-gray-600 dark:text-dark-300 border border-gray-300 dark:border-dark-600 hover:border-anime-500 dark:hover:border-anime-400'
                  }`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 rounded-xl transition-all duration-200 ${
                    viewMode === 'list' 
                      ? 'bg-gradient-to-r from-anime-500 to-accent-500 text-white shadow-anime' 
                      : 'bg-white dark:bg-dark-800 text-gray-600 dark:text-dark-300 border border-gray-300 dark:border-dark-600 hover:border-anime-500 dark:hover:border-anime-400'
                  }`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>

            {/* Products */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <ShoppingCart size={48} className="mx-auto" />
                </div>
                <h3 className="text-xl font-medium mb-2">No products found</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your filters or search terms
                </p>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
