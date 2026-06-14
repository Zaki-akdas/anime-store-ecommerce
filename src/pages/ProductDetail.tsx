import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { formatPriceINR } from '../utils/currency';
import { 
  Star, 
  Heart, 
  ShoppingCart, 
  Share2, 
  ArrowLeft,
  Shield,
  Truck,
  RotateCcw,
  Plus,
  Minus
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { products } from '../data/products';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, isInWishlist } = useAppStore();
  
  const [product, setProduct] = useState<any>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [showFullDescription, setShowFullDescription] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Find product by slug
    const foundProduct = products.find(p => p.slug === slug);
    if (foundProduct) {
      setProduct(foundProduct);
      // Set default size if available
      if (foundProduct.specifications?.Sizes) {
        const sizes = foundProduct.specifications.Sizes.split(', ');
        setSelectedSize(sizes[0]);
      }
    } else {
      // Redirect to products page if not found
      navigate('/products');
    }
  }, [slug, navigate]);

  useEffect(() => {
    if (product) {
      // Page entrance animation
      gsap.fromTo('.product-detail-content', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2 }
      );
      
      gsap.fromTo('.product-image', 
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.8, delay: 0.4 }
      );
    }
  }, [product]);

  // Use global store's wishlist checker for consistency

  const handleAddToCart = () => {
    if (product) {
      // Map selected size to a variant object when present
      const selectedVariant = selectedSize
        ? { id: `size-${selectedSize}`, name: 'Size', value: selectedSize }
        : undefined;
      addToCart(product, quantity, selectedVariant);
      // Success animation
      gsap.to('.add-to-cart-btn', {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1
      });
    }
  };

  const handleImageChange = (index: number) => {
    setSelectedImageIndex(index);
    gsap.fromTo(imageRef.current, 
      { opacity: 0.7, scale: 0.98 },
      { opacity: 1, scale: 1, duration: 0.3 }
    );
  };

  const relatedProducts = products
    .filter(p => p.category.id === product?.category.id && p.id !== product?.id)
    .slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 bg-gray-50 dark:bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-anime-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-dark-400">Loading product...</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen pt-32 bg-gray-50 dark:bg-dark-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-dark-400 mb-8">
          <Link to="/" className="hover:text-anime-500 dark:hover:text-anime-400 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-anime-500 dark:hover:text-anime-400 transition-colors">Products</Link>
          <span>/</span>
          <Link to={`/category/${product.category.slug}`} className="hover:text-anime-500 dark:hover:text-anime-400 transition-colors">{product.category.name}</Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-dark-100 font-medium">{product.name}</span>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 dark:text-dark-300 hover:text-anime-500 dark:hover:text-anime-400 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Products</span>
        </button>

        <div className="product-detail-content grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Product Images - Enhanced for Better Display */}
          <div className="space-y-4">
            <div className="product-image bg-white dark:bg-dark-800 rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-dark-700">
              <img
                ref={imageRef}
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] xl:h-[800px] object-contain bg-gray-50 dark:bg-dark-700"
              />
            </div>
            
            {/* Image Thumbnails - Enhanced */}
            {product.images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {product.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => handleImageChange(index)}
                    className={`flex-shrink-0 w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedImageIndex === index 
                        ? 'border-anime-500 dark:border-anime-400 shadow-anime' 
                        : 'border-gray-200 dark:border-dark-700 hover:border-anime-300 dark:hover:border-anime-600 hover:shadow-lg'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-contain bg-gray-50 dark:bg-dark-700"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            
            {/* Product Title and Rating */}
            <div>
              <div className="flex items-center space-x-2 text-sm text-anime-600 dark:text-anime-400 mb-2">
                <span className="bg-anime-100 dark:bg-anime-900/30 px-2 py-1 rounded-full">{product.category.name}</span>
                {product.isNew && (
                  <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-1 rounded-full">New</span>
                )}
                {product.isOnSale && (
                  <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2 py-1 rounded-full">Sale</span>
                )}
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-black text-gray-900 dark:text-dark-100 mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300 dark:text-dark-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600 dark:text-dark-400">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="text-4xl font-black text-gray-900 dark:text-dark-100">
                {formatPriceINR(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-2xl text-gray-500 dark:text-dark-500 line-through">
                    ${product.originalPrice}
                  </span>
                  <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-3 py-1 rounded-full text-sm font-bold">
                    Save {formatPriceINR(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-600 dark:text-dark-300 leading-relaxed">
                {showFullDescription ? product.description : product.shortDescription}
              </p>
              {product.description !== product.shortDescription && (
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="text-anime-600 dark:text-anime-400 hover:text-anime-700 dark:hover:text-anime-300 font-medium mt-2 transition-colors"
                >
                  {showFullDescription ? 'Show Less' : 'Read More'}
                </button>
              )}
            </div>

            {/* Size Selection */}
            {product.specifications?.Sizes && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-100 mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {product.specifications.Sizes.split(', ').map((size: string) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-lg font-medium transition-all ${
                        selectedSize === size
                          ? 'border-anime-500 bg-anime-50 dark:bg-anime-900/30 text-anime-600 dark:text-anime-400'
                          : 'border-gray-300 dark:border-dark-600 text-gray-700 dark:text-dark-300 hover:border-anime-300 dark:hover:border-anime-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Actions */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-gray-300 dark:border-dark-600 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 font-medium text-gray-900 dark:text-dark-100">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-gray-600 dark:text-dark-400">
                  {product.stock} in stock
                </span>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="add-to-cart-btn flex-1 px-6 py-3 bg-gradient-to-r from-anime-500 to-accent-500 hover:from-anime-600 hover:to-accent-600 text-white font-bold rounded-xl shadow-anime hover:shadow-anime-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
                
                <button
                  onClick={() => addToWishlist(product)}
                  className={`px-6 py-3 border-2 rounded-xl font-bold transition-all duration-200 flex items-center justify-center ${
                    isInWishlist(product.id)
                      ? 'border-red-500 bg-red-500 text-white'
                      : 'border-gray-300 dark:border-dark-600 text-gray-700 dark:text-dark-300 hover:border-red-500 hover:text-red-500'
                  }`}
                >
                  <Heart className="w-5 h-5" />
                </button>
                
                <button className="px-6 py-3 border-2 border-gray-300 dark:border-dark-600 text-gray-700 dark:text-dark-300 hover:border-anime-500 hover:text-anime-500 rounded-xl font-bold transition-all duration-200 flex items-center justify-center">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200 dark:border-dark-700">
              <div className="flex items-center space-x-3">
                <Shield className="w-6 h-6 text-anime-500" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-dark-100">Authentic</p>
                  <p className="text-sm text-gray-600 dark:text-dark-400">100% Genuine</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Truck className="w-6 h-6 text-anime-500" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-dark-100">Fast Shipping</p>
                  <p className="text-sm text-gray-600 dark:text-dark-400">2-3 Days</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <RotateCcw className="w-6 h-6 text-anime-500" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-dark-100">Easy Returns</p>
                  <p className="text-sm text-gray-600 dark:text-dark-400">30 Days</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Specifications */}
        {product.specifications && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-dark-100 mb-6">Specifications</h2>
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 border border-gray-200 dark:border-dark-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100 dark:border-dark-700 last:border-b-0">
                    <span className="font-medium text-gray-700 dark:text-dark-300">{key}:</span>
                    <span className="text-gray-900 dark:text-dark-100">{String(value)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-dark-100 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/products/${relatedProduct.slug}`}
                  className="bg-white dark:bg-dark-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-200 dark:border-dark-700 hover:border-anime-300 dark:hover:border-anime-600"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={relatedProduct.images[0]}
                      alt={relatedProduct.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-dark-100 mb-2 line-clamp-2 group-hover:text-anime-600 dark:group-hover:text-anime-400 transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-lg font-bold text-gray-900 dark:text-dark-100">
                      {formatPriceINR(relatedProduct.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
