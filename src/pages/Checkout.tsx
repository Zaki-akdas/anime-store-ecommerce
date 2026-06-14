import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { formatPriceINR } from '../utils/currency';
import QRPayment from '../components/QRPayment';
import { createOrder, verifySignature } from '../services/paymentApi';
import { CreditCard, Lock, Truck, Shield, ExternalLink, QrCode, Check } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal, clearCart, user } = useAppStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'razorpay' | 'quick' | 'qr' | 'cod'>('razorpay');
  const [customerInfo, setCustomerInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India'
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Listen for payment success
    const handlePaymentSuccess = (event: any) => {
      console.log('Payment successful:', event.detail);
      setIsProcessing(false);
      clearCart();
      alert('🎉 Payment successful! Your order has been placed.');
      navigate('/orders');
    };

    // Listen for payment dismissal
    const handlePaymentDismissed = () => {
      console.log('Payment was cancelled by user');
      setIsProcessing(false);
      // Don't show alert, user intentionally cancelled
    };

    // Listen for payment errors
    const handlePaymentError = (event: any) => {
      console.log('Payment error:', event.detail);
      setIsProcessing(false);
      alert(`❌ Payment failed: ${event.detail.error || 'Something went wrong'}`);
    };

    window.addEventListener('paymentSuccess', handlePaymentSuccess);
    window.addEventListener('paymentDismissed', handlePaymentDismissed);
    window.addEventListener('paymentError', handlePaymentError);

    return () => {
      window.removeEventListener('paymentSuccess', handlePaymentSuccess);
      window.removeEventListener('paymentDismissed', handlePaymentDismissed);
      window.removeEventListener('paymentError', handlePaymentError);
    };
  }, [clearCart, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleQuickPayment = async () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      alert('Please fill in all required fields');
      return;
    }

    // Validate phone number (should be 10 digits for Indian numbers)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(customerInfo.phone.replace(/[^0-9]/g, ''))) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerInfo.email)) {
      alert('Please enter a valid email address');
      return;
    }

    setIsProcessing(true);

    try {
      // Load Razorpay script
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      document.body.appendChild(script);

      script.onload = () => {
        const finalAmount = cartTotal * 1.08;
        const finalAmountInPaise = Math.round(finalAmount * 100);

        // Simple configuration without order_id to avoid API errors
        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_1DP5mmOlF5G5ag',
          amount: finalAmountInPaise,
          currency: 'INR',
          name: 'AAPEX - Anime Store',
          description: `Purchase from AAPEX - ${cart.length} items`,
          image: '/images/webimage/favicon.png',
          prefill: {
            name: customerInfo.name,
            email: customerInfo.email,
            contact: customerInfo.phone.replace(/[^0-9]/g, '')
          },
          notes: {
            address: `${customerInfo.address}, ${customerInfo.city}, ${customerInfo.state} ${customerInfo.zipCode}`
          },
          theme: {
            color: '#3b82f6'
          },
          handler: function (response: any) {
            console.log('Payment successful:', response);
            
            // Store the completed order
            const orderInfo = {
              orderId: response.razorpay_payment_id || `manual_${Date.now()}`,
              amount: finalAmount,
              customerInfo,
              cart: cart,
              timestamp: Date.now(),
              paymentMethod: 'Quick Pay',
              paymentStatus: 'completed',
              paymentId: response.razorpay_payment_id,
              orderStatus: 'confirmed'
            };
            
            // Save to orders list
            const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
            existingOrders.unshift(orderInfo);
            localStorage.setItem('userOrders', JSON.stringify(existingOrders));
            
            setIsProcessing(false);
            clearCart();
            alert('🎉 Payment successful! Your order has been placed.\n\nOrder ID: ' + orderInfo.orderId);
            navigate('/orders');
          },
          modal: {
            ondismiss: function() {
              console.log('Payment cancelled by user');
              setIsProcessing(false);
            }
          }
        };

        const razorpayInstance = new (window as any).Razorpay(options);
        razorpayInstance.open();
      };

      script.onerror = () => {
        console.error('Failed to load Razorpay script');
        setIsProcessing(false);
        alert('Failed to load payment gateway. Please try again.');
      };
      
    } catch (error) {
      console.error('Quick payment failed:', error);
      setIsProcessing(false);
      alert('Failed to initialize payment. Please try again.');
    }
  };

  // QR Payment now redirects directly to Razorpay - no manual confirmation needed

  const handleRazorpayPayment = async () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      alert('Please fill in all required fields');
      return;
    }

    // Validate phone number (should be 10 digits for Indian numbers)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(customerInfo.phone.replace(/[^0-9]/g, ''))) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerInfo.email)) {
      alert('Please enter a valid email address');
      return;
    }

    setIsProcessing(true);

    try {
      // Calculate final amount including tax and convert to paise
      const finalAmount = cartTotal * 1.08;
      const amountInPaise = Math.round(finalAmount * 100);

      // 1) Create order on server
      const order = await createOrder(amountInPaise, 'INR');

      // 2) Load Razorpay script
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      await new Promise<void>((resolve, reject) => {
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Razorpay script'));
        document.body.appendChild(script);
      });

      // 3) Open checkout with order_id
      const options: any = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'AAPEX - Anime Store',
        description: `Order - ${cart.length} items`,
        image: '/images/webimage/favicon.png',
        order_id: order.id,
        prefill: {
          name: customerInfo.name,
          email: customerInfo.email,
          contact: customerInfo.phone.replace(/[^0-9]/g, ''),
        },
        theme: { color: '#3b82f6' },
        handler: async (response: any) => {
          try {
            // 4) Verify signature on server
            const { valid } = await verifySignature({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (!valid) throw new Error('Signature verification failed');

            // 5) Success – store order and clear cart
            const orderInfo = {
              orderId: response.razorpay_order_id,
              amount: finalAmount,
              customerInfo,
              cart: cart,
              timestamp: Date.now(),
              paymentMethod: 'Razorpay',
              paymentStatus: 'completed',
              paymentId: response.razorpay_payment_id,
              orderStatus: 'confirmed',
            };
            const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
            existingOrders.unshift(orderInfo);
            localStorage.setItem('userOrders', JSON.stringify(existingOrders));

            setIsProcessing(false);
            clearCart();
            alert('🎉 Payment successful! Your order has been placed.');
            navigate('/orders');
          } catch (e) {
            console.error(e);
            setIsProcessing(false);
            alert('Payment verification failed. Please contact support.');
          }
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
          },
        },
      };

      const razorpay = new (window as any).Razorpay(options);
      razorpay.on('payment.failed', (resp: any) => {
        console.error('Payment failed', resp?.error);
        setIsProcessing(false);
        alert(`Payment failed: ${resp?.error?.description || 'Unknown error'}`);
      });
      razorpay.open();
    } catch (error) {
      console.error('Payment initiation failed:', error);
      setIsProcessing(false);
      alert('Failed to start payment. Please try again.');
    }
  };

  const handlePaymentConfirmation = () => {
    // Check if there's a pending order
    const pendingOrder = localStorage.getItem('pendingOrder');
    if (pendingOrder) {
      // Ask user to confirm they completed payment
      const paymentConfirmed = window.confirm(
        '⚠️ IMPORTANT: Please confirm that you have successfully completed the payment.\n\n' +
        'Click OK only if:\n' +
        '✅ Payment was successful\n' +
        '✅ You received payment confirmation\n' +
        '✅ Money was deducted from your account\n\n' +
        'Clicking OK without completing payment is fraudulent.\n\n' +
        'Did you successfully complete the payment?'
      );
      
      if (paymentConfirmed) {
        // Clear the pending order
        localStorage.removeItem('pendingOrder');
        
        // Store the completed order with timestamp
        const orderData = JSON.parse(pendingOrder);
        const completedOrder = {
          ...orderData,
          paymentStatus: 'completed',
          paymentConfirmedAt: Date.now(),
          orderStatus: 'confirmed'
        };
        
        // Save to orders list in localStorage
        const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
        existingOrders.unshift(completedOrder);
        localStorage.setItem('userOrders', JSON.stringify(existingOrders));
        
        // Clear the cart
        clearCart();
        
        // Show success message
        alert('🎉 Payment confirmed! Your order has been placed successfully.\n\nOrder ID: ' + orderData.orderId);
        
        // Navigate to orders page
        navigate('/orders');
      }
    } else {
      alert('⚠️ No pending payment found. Please complete payment first by clicking the payment button above.');
    }
  };

  const formatPrice = (price: number) => {
    return formatPriceINR(price);
  };

  const handleCashOnDelivery = () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address || !customerInfo.city || !customerInfo.state || !customerInfo.zipCode) {
      alert('Please fill in full address details for Cash on Delivery');
      return;
    }
    const orderId = `cod_${Date.now()}`;
    const orderInfo = {
      orderId,
      amount: cartTotal,
      customerInfo,
      cart: cart,
      timestamp: Date.now(),
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'pending',
      orderStatus: 'processing'
    };
    const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    existingOrders.unshift(orderInfo);
    localStorage.setItem('userOrders', JSON.stringify(existingOrders));
    clearCart();
    alert('Order placed with Cash on Delivery. You will pay at delivery.');
    navigate('/orders');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="py-20">
            <CreditCard className="w-24 h-24 text-neutral-300 dark:text-neutral-600 mx-auto mb-8" />
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">
              Your Cart is Empty
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
              Add some amazing anime merchandise to your cart before checkout.
            </p>
            <button
              onClick={() => navigate('/products')}
              className="px-8 py-3 bg-accent-600 hover:bg-accent-700 text-white font-semibold rounded-lg transition-colors duration-200"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-8 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white mb-2 sm:mb-4">
            Checkout
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400">
            Complete your order with secure payment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Customer Information */}
          <div className="space-y-8">
            
            {/* Contact Information */}
            <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={customerInfo.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors duration-200"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={customerInfo.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors duration-200"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Phone Number * (Indian format: 10 digits)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={customerInfo.phone}
                    onChange={handleInputChange}
                    placeholder="9876543210"
                    className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors duration-200"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
                Shipping Address
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={customerInfo.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors duration-200"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={customerInfo.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={customerInfo.state}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors duration-200"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={customerInfo.zipCode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Country
                    </label>
                    <select
                      name="country"
                      value={customerInfo.country}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors duration-200"
                    >
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="Canada">Canada</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Japan">Japan</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-8">
            
            {/* Cart Items */}
            <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
                Order Summary ({cart.length} items)
              </h2>
              <div className="space-y-4 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 object-contain bg-neutral-100 dark:bg-neutral-700 rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-neutral-900 dark:text-white line-clamp-1">
                        {item.product.name}
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-neutral-900 dark:text-white">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Total */}
            <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
              <div className="space-y-4">
                <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
                  <span>Tax</span>
                  <span>{formatPrice(cartTotal * 0.08)}</span>
                </div>
                <div className="border-t border-neutral-200 dark:border-neutral-700 pt-4">
                  <div className="flex justify-between text-xl font-bold text-neutral-900 dark:text-white">
                    <span>Total</span>
                    <span>{formatPrice(cartTotal * 1.08)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Security */}
            <div className="bg-accent-50 dark:bg-accent-900/20 rounded-xl p-6 border border-accent-200 dark:border-accent-700">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                <h3 className="font-semibold text-accent-900 dark:text-accent-100">
                  Secure Payment
                </h3>
              </div>
              <div className="space-y-2 text-sm text-accent-800 dark:text-accent-200">
                <div className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>256-bit SSL Encryption</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4" />
                  <span>Secure Payment via Razorpay</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CreditCard className="w-4 h-4" />
                  <span>PCI DSS Compliant</span>
                </div>
              </div>
            </div>

            {/* Payment Options */}
            <div className="space-y-4">
              {/* Payment Method Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">Choose Payment Method</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {/* Razorpay Payment */}
                  <button
                    onClick={() => setSelectedPaymentMethod('razorpay')}
                    className={`p-4 border-2 rounded-xl transition-all text-center ${
                      selectedPaymentMethod === 'razorpay'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                    }`}
                  >
                    <CreditCard className="w-6 h-6 text-blue-600 dark:text-blue-400 mb-2 mx-auto" />
                    <h4 className="font-medium text-neutral-900 dark:text-white">Cards & UPI</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">All payment methods</p>
                  </button>

                  {/* Quick Payment */}
                  <button
                    onClick={() => setSelectedPaymentMethod('quick')}
                    className={`p-4 border-2 rounded-xl transition-all text-center ${
                      selectedPaymentMethod === 'quick'
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                    }`}
                  >
                    <ExternalLink className="w-6 h-6 text-green-600 dark:text-green-400 mb-2 mx-auto" />
                    <h4 className="font-medium text-neutral-900 dark:text-white">Quick Pay</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Instant redirect</p>
                  </button>

                  {/* QR Code Payment */}
                  <button
                    onClick={() => setSelectedPaymentMethod('qr')}
                    className={`p-4 border-2 rounded-xl transition-all text-center ${
                      selectedPaymentMethod === 'qr'
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                    }`}
                  >
                    <QrCode className="w-6 h-6 text-purple-600 dark:text-purple-400 mb-2 mx-auto" />
                    <h4 className="font-medium text-neutral-900 dark:text-white">QR Code</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Scan & pay</p>
                  </button>

                  {/* Cash on Delivery */}
                  <button
                    onClick={() => setSelectedPaymentMethod('cod')}
                    className={`p-4 border-2 rounded-xl transition-all text-center ${
                      selectedPaymentMethod === 'cod'
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                    }`}
                  >
                    <Truck className="w-6 h-6 text-amber-600 dark:text-amber-400 mb-2 mx-auto" />
                    <h4 className="font-medium text-neutral-900 dark:text-white">Cash on Delivery</h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Pay at delivery</p>
                  </button>
                </div>
              </div>

              {/* Payment Method Content */}
              {selectedPaymentMethod === 'qr' && (
                <QRPayment 
                  amount={cartTotal * 1.08}
                />
              )}

              {selectedPaymentMethod === 'quick' && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <ExternalLink className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-semibold text-blue-900 dark:text-blue-200">Quick Payment</h3>
                    <span className="text-xs bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">Instant</span>
                  </div>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">
                    Pay instantly via Razorpay.me - Opens in new tab with all payment methods
                  </p>
                  <button
                    onClick={handleQuickPayment}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Quick Pay {formatPrice(cartTotal * 1.08)}</span>
                  </button>
                </div>
              )}

              {selectedPaymentMethod === 'razorpay' && (
                <div className="space-y-3">
                  <button
                    onClick={handleRazorpayPayment}
                    disabled={isProcessing}
                    className="w-full py-4 bg-accent-600 hover:bg-accent-700 disabled:bg-neutral-400 text-white font-semibold text-lg rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <ExternalLink className="w-5 h-5" />
                        <span>Pay {formatPrice(cartTotal * 1.08)} via Razorpay</span>
                      </>
                    )}
                  </button>
                  
                  {/* Payment Confirmation Button - Shows after payment redirection */}
                  <div className="border-t border-neutral-200 dark:border-neutral-700 pt-3">
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2 text-center">
                      Already completed payment? Confirm your order:
                    </p>
                    <button
                      onClick={handlePaymentConfirmation}
                      className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Confirm Payment Completed</span>
                    </button>
                  </div>
                </div>
              )}

              {selectedPaymentMethod === 'cod' && (
                <div className="space-y-3">
                  <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                    <p className="text-sm text-amber-800 dark:text-amber-200 mb-2">Cash on Delivery selected.</p>
                    <p className="text-xs text-amber-700 dark:text-amber-300">Ensure your address and phone number are correct.</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCashOnDelivery}
                    className="w-full py-4 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-semibold rounded-lg hover:opacity-90 transition-colors"
                  >
                    Place Order - Cash on Delivery
                  </button>
                </div>
              )}
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 text-center">
              By placing your order, you agree to our{' '}
              <a
                href="https://merchant.razorpay.com/policy/Qw8X2K0pOhGQqi/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-600 dark:text-accent-400 hover:underline"
              >
                Terms of Service
              </a>
              {' '}and{' '}
              <button
                onClick={() => navigate('/privacy-policy')}
                className="text-accent-600 dark:text-accent-400 hover:underline"
              >
                Privacy Policy
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
