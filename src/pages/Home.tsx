import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { formatPriceINR } from '../utils/currency';
import { 
  Star, 
  Heart, 
  ArrowRight,
  Shield, 
  Truck, 
  Award,
  Users,
  ChevronRight
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { products, categories } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const { addToCart, addToWishlist, isInWishlist } = useAppStore();

  const featuredProducts = products.slice(0, 6);
  const trendingCategories = categories.slice(0, 4);

  // Use global store wishlist checker for consistency

  useEffect(() => {
    // Professional entrance animation
    const heroTl = gsap.timeline({ delay: 0.3 });
    
    heroTl.fromTo('.hero-content', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    );

    // Scroll-triggered animations
    gsap.fromTo('.feature-card', 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6, 
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.feature-card',
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo('.product-card', 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6, 
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.product-card',
          start: 'top 80%',
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen">
      {/* Ultra-Professional Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900"
      >
        {/* Sophisticated Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/20 to-neutral-900/20"></div>
        </div>
        
        {/* Subtle Premium Accent */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Professional Hero Content */}
          <div className="hero-content space-y-10">
            
            {/* Status Indicator */}
            <div className="inline-flex items-center space-x-3 px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <span className="text-sm font-medium text-neutral-300 tracking-wide">PREMIUM MARKETPLACE</span>
            </div>
            
            {/* Professional Main Heading */}
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
                <span className="block text-neutral-100">Premium</span>
                <span className="block bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
                  Anime Marketplace
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-neutral-400 max-w-3xl mx-auto leading-relaxed font-light">
                Curated collection of authentic anime merchandise from trusted sellers worldwide.
              </p>
            </div>
            
            {/* Professional CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link
                to="/products"
                className="group w-full sm:w-auto px-8 py-4 bg-accent-600 hover:bg-accent-700 text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              
              <Link
                to="/categories"
                className="group w-full sm:w-auto px-8 py-4 bg-transparent border border-neutral-600 hover:border-neutral-500 text-neutral-300 hover:text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>Browse Categories</span>
              </Link>
            </div>

            {/* Professional Metrics */}
            <div className="grid grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">50K+</div>
                <div className="text-sm text-neutral-400 font-medium">Satisfied Customers</div>
              </div>
              
              <div className="text-center border-x border-neutral-700">
                <div className="text-3xl font-bold text-white mb-1">10K+</div>
                <div className="text-sm text-neutral-400 font-medium">Premium Products</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">99.8%</div>
                <div className="text-sm text-neutral-400 font-medium">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Features Section */}
      <section className="py-24 bg-white dark:bg-neutral-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Why Choose Our Platform
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Professional service backed by years of expertise in anime merchandise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="feature-card text-center p-6 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-accent-300 dark:hover:border-accent-600 transition-all duration-200">
              <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-accent-600 dark:text-accent-400" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Verified Authentic</h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">All products verified for authenticity with certificate guarantee</p>
            </div>

            <div className="feature-card text-center p-6 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-accent-300 dark:hover:border-accent-600 transition-all duration-200">
              <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Truck className="w-6 h-6 text-accent-600 dark:text-accent-400" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Fast Delivery</h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">Express shipping worldwide with tracking and insurance included</p>
            </div>

            <div className="feature-card text-center p-6 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-accent-300 dark:hover:border-accent-600 transition-all duration-200">
              <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-accent-600 dark:text-accent-400" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Premium Quality</h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">Carefully curated collection meeting the highest quality standards</p>
            </div>

            <div className="feature-card text-center p-6 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-accent-300 dark:hover:border-accent-600 transition-all duration-200">
              <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-accent-600 dark:text-accent-400" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Expert Support</h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">Dedicated customer service from anime merchandise specialists</p>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Featured Products */}
      <section className="products-section py-24 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Handpicked premium anime merchandise from our curated collection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card group bg-white dark:bg-neutral-800 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 hover:border-accent-300 dark:hover:border-accent-600 transition-all duration-200 hover:shadow-lg">
                
                {/* Professional Product Image */}
                <Link to={`/products/${product.slug}`} className="block relative overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    loading="lazy"
                    width="640"
                    height="320"
                    className="w-full h-64 sm:h-72 md:h-80 object-contain bg-neutral-50 dark:bg-neutral-700 group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Professional Badges */}
                  {product.isNew && (
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-accent-600 text-white text-xs font-semibold rounded-full">
                        New
                      </span>
                    </div>
                  )}
                  {product.isOnSale && (
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-full">
                        Sale
                      </span>
                    </div>
                  )}
                </Link>

                {/* Professional Actions */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button
                    onClick={() => addToWishlist(product)}
                    className={`p-2 rounded-lg backdrop-blur-sm transition-all duration-200 ${
                      isInWishlist(product.id)
                        ? 'bg-accent-600 text-white'
                        : 'bg-white/90 dark:bg-neutral-800/90 text-neutral-700 dark:text-neutral-300 hover:bg-accent-600 hover:text-white'
                    }`}
                  >
                    <Heart className="w-4 h-4" />
                  </button>
                </div>

                {/* Professional Product Info */}
                <div className="p-6">
                  <div className="mb-4">
                    <span className="text-xs font-medium text-accent-600 dark:text-accent-400 uppercase tracking-wide">
                      {product.category.name}
                    </span>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mt-1 line-clamp-2">
                      {product.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-neutral-300 dark:text-neutral-600'
                          }`}
                        />
                      ))}
                      <span className="text-sm text-neutral-600 dark:text-neutral-400 ml-2">
                        ({product.reviewCount})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-neutral-900 dark:text-white">
                        {formatPriceINR(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-neutral-500 dark:text-neutral-400 line-through ml-2">
                          {formatPriceINR(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    
                    <button
                      onClick={() => addToCart(product)}
                      className="px-4 py-2 bg-accent-600 hover:bg-accent-700 text-white text-sm font-semibold rounded-lg transition-colors duration-200"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center space-x-2 px-8 py-3 bg-accent-600 hover:bg-accent-700 text-white font-semibold rounded-lg transition-colors duration-200"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Professional Categories Section */}
      <section className="py-24 bg-white dark:bg-neutral-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Explore our carefully organized collections to find exactly what you're looking for
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trendingCategories.map((category) => (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="group block p-6 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-accent-300 dark:hover:border-accent-600 transition-all duration-200 hover:shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-accent-100 dark:bg-accent-900/30 rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl group-hover:scale-110 transition-transform duration-200">
                  {category.icon}
                </div>
                
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  {category.name}
                </h3>
                
                <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">
                  {category.description}
                </p>
                
                <div className="inline-flex items-center text-accent-600 dark:text-accent-400 font-medium text-sm">
                  <span>Explore</span>
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
