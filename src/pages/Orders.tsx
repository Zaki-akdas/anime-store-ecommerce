import { useState, useEffect } from 'react';
import { formatPriceINR } from '../utils/currency';
import { Package, Calendar, CreditCard, Truck, CheckCircle, Clock, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Order {
  orderId: string;
  amount: number;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  cart: Array<{
    id: string;
    product: {
      id: string;
      name: string;
      price: number;
      images: string[];
    };
    quantity: number;
  }>;
  timestamp: number;
  paymentMethod?: string;
  paymentStatus: string;
  paymentConfirmedAt?: number;
  orderStatus: string;
}

const Orders = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [orders, setOrders] = useState<Order[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load orders from localStorage
    const savedOrders = localStorage.getItem('userOrders');
    if (savedOrders) {
      try {
        const parsedOrders = JSON.parse(savedOrders);
        setOrders(parsedOrders);
      } catch (error) {
        console.error('Error parsing orders:', error);
        setOrders([]);
      }
    }
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'processing':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'shipped':
        return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'processing':
        return <Package className="w-4 h-4" />;
      case 'shipped':
        return <Truck className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  const filteredOrders = orders.filter(order => 
    selectedStatus === 'all' || order.orderStatus === selectedStatus
  );

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="py-20">
            <ShoppingBag className="w-24 h-24 text-neutral-300 dark:text-neutral-600 mx-auto mb-8" />
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">
              No Orders Yet
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
              You haven't placed any orders yet. Start shopping for amazing anime merchandise!
            </p>
            <button
              onClick={() => navigate('/products')}
              className="px-8 py-3 bg-accent-600 hover:bg-accent-700 text-white font-semibold rounded-lg transition-colors duration-200"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            My Orders
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Track and manage your anime merchandise orders
          </p>
        </div>

        {/* Status Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {['all', 'confirmed', 'pending', 'processing', 'shipped'].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedStatus === status
                    ? 'bg-accent-600 text-white'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                }`}
              >
                {status === 'all' ? 'All Orders' : status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div
              key={order.orderId}
              className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700"
            >
              
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                    Order #{order.orderId}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-neutral-600 dark:text-neutral-400">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(order.timestamp).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <CreditCard className="w-4 h-4" />
                      <span>{order.paymentMethod || 'Razorpay'}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                  <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.orderStatus)}`}>
                    {getStatusIcon(order.orderStatus)}
                    <span>{order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}</span>
                  </div>
                  <div className="text-lg font-bold text-neutral-900 dark:text-white">
                    {formatPriceINR(order.amount)}
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-4">
                <h4 className="font-medium text-neutral-900 dark:text-white">Items ({order.cart.length})</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {order.cart.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 p-3 bg-white dark:bg-neutral-700 rounded-lg">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-12 h-12 object-contain bg-neutral-100 dark:bg-neutral-600 rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="font-medium text-neutral-900 dark:text-white truncate">
                          {item.product.name}
                        </h5>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                          Qty: {item.quantity} × {formatPriceINR(item.product.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer Info */}
              <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-600">
                <h4 className="font-medium text-neutral-900 dark:text-white mb-3">Delivery Address</h4>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  <p className="font-medium text-neutral-900 dark:text-white">{order.customerInfo.name}</p>
                  <p>{order.customerInfo.email}</p>
                  <p>{order.customerInfo.phone}</p>
                  {order.customerInfo.address && (
                    <p className="mt-1">
                      {order.customerInfo.address}, {order.customerInfo.city}, {order.customerInfo.state} {order.customerInfo.zipCode}, {order.customerInfo.country}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredOrders.length === 0 && orders.length > 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-neutral-300 dark:text-neutral-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-neutral-900 dark:text-white mb-2">
              No orders found
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              No orders found for the selected status.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
