import { useState } from 'react';
import { Search, Package, CheckCircle, MapPin } from 'lucide-react';

const TrackOrder = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [orderData, setOrderData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setOrderData({
        orderNumber: trackingNumber,
        status: 'In Transit',
        estimatedDelivery: '2025-07-25',
        currentLocation: 'Distribution Center - Tokyo',
        timeline: [
          {
            status: 'Order Placed',
            date: '2025-07-22',
            time: '10:30 AM',
            completed: true,
            description: 'Your order has been confirmed and is being processed.'
          },
          {
            status: 'Processing',
            date: '2025-07-22',
            time: '2:45 PM',
            completed: true,
            description: 'Items are being picked and packed for shipment.'
          },
          {
            status: 'Shipped',
            date: '2025-07-23',
            time: '9:15 AM',
            completed: true,
            description: 'Your package has been shipped and is on its way.'
          },
          {
            status: 'In Transit',
            date: '2025-07-24',
            time: '1:20 PM',
            completed: true,
            description: 'Package is currently in transit to your delivery address.'
          },
          {
            status: 'Out for Delivery',
            date: '2025-07-25',
            time: '8:00 AM',
            completed: false,
            description: 'Package will be out for delivery soon.'
          },
          {
            status: 'Delivered',
            date: '2025-07-25',
            time: '',
            completed: false,
            description: 'Package will be delivered to your address.'
          }
        ]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Track Your Order
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Enter your tracking number to see the latest updates on your order
          </p>
        </div>

        {/* Search Form */}
        <div className="mb-12">
          <form onSubmit={handleTrackOrder} className="max-w-md mx-auto">
            <div className="flex space-x-3">
              <div className="flex-1">
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="Enter tracking number (e.g., AS123456789)"
                  className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 text-neutral-900 dark:text-white placeholder-neutral-500 dark:placeholder-neutral-400"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-accent-600 hover:bg-accent-700 disabled:bg-accent-400 text-white rounded-lg transition-colors font-medium flex items-center space-x-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Search className="w-5 h-5" />
                )}
                <span>{loading ? 'Tracking...' : 'Track'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Order Results */}
        {orderData && (
          <div className="space-y-8">
            {/* Order Summary */}
            <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
                  Order #{orderData.orderNumber}
                </h2>
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">
                  {orderData.status}
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-accent-600" />
                  <div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Current Location</p>
                    <p className="font-medium text-neutral-900 dark:text-white">{orderData.currentLocation}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Package className="w-5 h-5 text-accent-600" />
                  <div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Estimated Delivery</p>
                    <p className="font-medium text-neutral-900 dark:text-white">{orderData.estimatedDelivery}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tracking Timeline */}
            <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-6">
                Tracking Timeline
              </h3>
              
              <div className="space-y-6">
                {orderData.timeline.map((item: any, index: number) => (
                  <div key={index} className="flex space-x-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        item.completed 
                          ? 'bg-green-500 text-white' 
                          : 'bg-neutral-300 dark:bg-neutral-600 text-neutral-600 dark:text-neutral-400'
                      }`}>
                        {item.completed ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          <div className="w-3 h-3 bg-current rounded-full" />
                        )}
                      </div>
                      {index < orderData.timeline.length - 1 && (
                        <div className={`w-0.5 h-16 mt-2 ${
                          item.completed ? 'bg-green-500' : 'bg-neutral-300 dark:bg-neutral-600'
                        }`} />
                      )}
                    </div>
                    
                    <div className="flex-1 pb-8">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h4 className={`font-medium ${
                          item.completed 
                            ? 'text-neutral-900 dark:text-white' 
                            : 'text-neutral-600 dark:text-neutral-400'
                        }`}>
                          {item.status}
                        </h4>
                        <div className="text-sm text-neutral-600 dark:text-neutral-400">
                          {item.date} {item.time && `• ${item.time}`}
                        </div>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-gradient-to-r from-accent-50 to-anime-50 dark:from-neutral-800 dark:to-neutral-800 rounded-xl p-6 border border-accent-200 dark:border-neutral-700 text-center">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                Need Help?
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                Contact our support team if you have any questions about your order.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-4 py-2 bg-accent-600 hover:bg-accent-700 text-white rounded-lg transition-colors font-medium"
              >
                Contact Support
              </a>
            </div>
          </div>
        )}

        {/* Demo Notice */}
        {!orderData && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6 text-center">
            <p className="text-blue-800 dark:text-blue-300">
              <strong>Demo:</strong> Try tracking with any number (e.g., "AS123456789") to see the tracking interface.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackOrder;
