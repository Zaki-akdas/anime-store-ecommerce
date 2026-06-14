import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { formatPriceINR } from '../utils/currency';
import { X, Plus, Minus, ShoppingBag, Sparkles, Gift, Truck, CreditCard, Shield } from 'lucide-react';
import { gsap } from 'gsap';

const Cart = () => {
  const cartRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const {
    cart,
    cartTotal,
    cartItemCount,
    cartOpen,
    toggleCart,
  updateCartItemQuantityById,
  removeCartItem
  } = useAppStore();

  useEffect(() => {
    if (cartOpen) {
      // Animate backdrop fade in
      gsap.set(backdropRef.current, { opacity: 0 });
      gsap.to(backdropRef.current, { opacity: 1, duration: 0.3 });

      // Animate cart sliding in with premium bounce effect
      gsap.fromTo(
        cartRef.current,
        { x: '100%', scale: 0.95 },
        { 
          x: '0%', 
          scale: 1,
          duration: 0.5, 
          ease: 'back.out(1.2)',
        }
      );

      // Animate cart items staggered entry
      gsap.fromTo(
        '.cart-item',
        { opacity: 0, x: 20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.4, 
          stagger: 0.1, 
          delay: 0.2,
          ease: 'power2.out'
        }
      );

      // Animate floating elements
      gsap.to('.floating-element', {
        y: -5,
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: 'power2.inOut',
        stagger: 0.3
      });
    } else {
      // Close animation
      gsap.to(cartRef.current, { 
        x: '100%', 
        scale: 0.95,
        duration: 0.3, 
        ease: 'power2.in'
      });
      gsap.to(backdropRef.current, { opacity: 0, duration: 0.3 });
    }
  }, [cartOpen]);

  const formatPrice = (price: number) => {
    return formatPriceINR(price);
  };

  return (
    <div className="fixed inset-0 z-[70] overflow-hidden">
      {/* Premium Backdrop with Blur */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-gradient-to-br from-black/60 via-purple-900/20 to-black/60 backdrop-blur-md"
        onClick={toggleCart}
      />
      
      {/* Premium Cart Sidebar */}
      <div 
        ref={cartRef}
        className="cart-sidebar absolute top-0 right-0 h-full w-full max-w-md bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 shadow-2xl flex flex-col border-l border-purple-200/30 dark:border-purple-500/20"
      >
        {/* Premium Header with Gradient */}
        <div className="relative bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 p-6 text-white overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="floating-element absolute top-4 left-4 w-8 h-8 bg-white/20 rounded-full"></div>
            <div className="floating-element absolute top-8 right-8 w-6 h-6 bg-white/15 rounded-full"></div>
            <div className="floating-element absolute bottom-4 left-8 w-4 h-4 bg-white/25 rounded-full"></div>
          </div>
          
          <div className="relative flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center">
              <div className="relative mr-3">
                <ShoppingBag className="h-6 w-6" />
                <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-yellow-300" />
              </div>
              Cart ({cartItemCount})
            </h2>
            <button
              onClick={toggleCart}
              className="p-2 hover:bg-white/20 rounded-full transition-all duration-200 hover:scale-110"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* Premium progress indicator */}
          <div className="mt-4 bg-white/20 rounded-full h-1 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-yellow-300 to-orange-300 h-full transition-all duration-500"
              style={{ width: `${Math.min((cartTotal / 50) * 100, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Cart Items with Premium Styling */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="relative inline-block mb-6">
                <ShoppingBag className="mx-auto h-20 w-20 text-gray-400 mb-4" />
                <Sparkles className="absolute -top-2 -right-2 h-8 w-8 text-purple-400 animate-pulse" />
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-3">
                Your cart is empty
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                Discover amazing anime merchandise and<br />
                start your collection today!
              </p>
              <Link
                to="/products"
                onClick={toggleCart}
                className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-xl hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Gift className="mr-2 h-5 w-5" />
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="cart-item group relative p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl border border-purple-100 dark:border-purple-500/20 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                >
                  {/* Premium glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative flex items-start space-x-4">
                    <div className="relative">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shadow-md ring-2 ring-purple-100 dark:ring-purple-500/20"
                      />
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                        {item.quantity}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate mb-1">
                        {item.product.name}
                      </h4>
                      {item.selectedVariant?.value && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                          {item.selectedVariant.name}: <span className="font-medium">{item.selectedVariant.value}</span>
                        </p>
                      )}
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                          {formatPrice(item.product.price)}
                        </span>
                        {item.product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            {formatPrice(item.product.originalPrice)}
                          </span>
                        )}
                      </div>
                      
                      {/* Premium Quantity Controls */}
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => updateCartItemQuantityById(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full hover:from-red-600 hover:to-pink-600 transform hover:scale-110 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={14} />
                        </button>
                        
                        <div className="w-12 h-8 flex items-center justify-center bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-lg border border-purple-200 dark:border-purple-500/30">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">
                            {item.quantity}
                          </span>
                        </div>
                        
                        <button
                          onClick={() => updateCartItemQuantityById(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full hover:from-green-600 hover:to-emerald-600 transform hover:scale-110 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end space-y-2">
                      <button
                        onClick={() => removeCartItem(item.id)}
                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-all duration-200 hover:scale-110"
                      >
                        <X size={16} />
                      </button>
                      <div className="text-right">
                        <p className="text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Premium Footer */}
        {cart.length > 0 && (
          <div className="relative bg-gradient-to-br from-white via-purple-50/50 to-blue-50/50 dark:from-gray-800 dark:via-purple-900/20 dark:to-blue-900/20 border-t border-purple-200/30 dark:border-purple-500/20 p-6 space-y-6">
            {/* Free Shipping Progress */}
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 p-4 rounded-2xl border border-purple-200/50 dark:border-purple-500/30">
              <div className="flex items-center justify-between text-sm mb-3">
                <div className="flex items-center space-x-2">
                  <Truck className="h-4 w-4 text-purple-600" />
                  <span className="font-medium text-purple-800 dark:text-purple-300">
                    Free shipping at $50
                  </span>
                </div>
                <span className="font-bold text-purple-700 dark:text-purple-300">
                  {cartTotal >= 50 
                    ? '🎉 Unlocked!' 
                    : `${formatPrice(50 - cartTotal)} to go`
                  }
                </span>
              </div>
              <div className="relative w-full bg-purple-200 dark:bg-purple-700/50 rounded-full h-3 overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 rounded-full transition-all duration-500 shadow-lg"
                  style={{ width: `${Math.min((cartTotal / 50) * 100, 100)}%` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full"></div>
              </div>
            </div>
            
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-gray-700 dark:text-gray-300">Subtotal:</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {formatPrice(cartTotal)}
              </span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
              <Shield className="h-4 w-4" />
              <span>Secure checkout • Free returns • 24/7 support</span>
            </div>
            
            {/* Action Buttons */}
            <div className="space-y-3">
              <Link
                to="/checkout"
                onClick={toggleCart}
                className="group w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white font-bold rounded-2xl hover:from-purple-700 hover:via-blue-700 hover:to-indigo-700 transform hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-2xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <CreditCard className="mr-2 h-5 w-5 relative z-10" />
                <span className="relative z-10">Secure Checkout</span>
              </Link>
              
              <Link
                to="/products"
                onClick={toggleCart}
                className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-xl hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 transform hover:scale-[1.02] transition-all duration-200 border border-gray-200 dark:border-gray-600"
              >
                <ShoppingBag className="mr-2 h-4 w-4" />
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
