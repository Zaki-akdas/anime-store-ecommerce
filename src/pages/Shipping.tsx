import { Truck, Clock, MapPin } from 'lucide-react';

const Shipping = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Shipping Information
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Fast and secure delivery options for your anime merchandise
          </p>
        </div>

        {/* Shipping Options */}
        <div className="grid gap-6 mb-12">
          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center space-x-3 mb-4">
              <Truck className="w-6 h-6 text-accent-600" />
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
                Standard Shipping
              </h2>
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 mb-2">
              5-7 business days delivery
            </p>
            <p className="text-2xl font-bold text-accent-600">FREE</p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              on orders over $50
            </p>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center space-x-3 mb-4">
              <Clock className="w-6 h-6 text-accent-600" />
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
                Express Shipping
              </h2>
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 mb-2">
              2-3 business days delivery
            </p>
            <p className="text-2xl font-bold text-accent-600">$9.99</p>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center space-x-3 mb-4">
              <MapPin className="w-6 h-6 text-accent-600" />
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
                International Shipping
              </h2>
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 mb-2">
              7-14 business days delivery
            </p>
            <p className="text-2xl font-bold text-accent-600">$19.99</p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Customs fees may apply
            </p>
          </div>
        </div>

        {/* Additional Information */}
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Shipping Policies
            </h2>
            <div className="text-neutral-700 dark:text-neutral-300 space-y-4">
              <p>
                All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays.
              </p>
              <p>
                If we are experiencing a high volume of orders, shipments may be delayed by a few days. Please allow additional days in transit for delivery.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Tracking Your Order
            </h2>
            <div className="text-neutral-700 dark:text-neutral-300 space-y-4">
              <p>
                You will receive a Shipment Confirmation email once your order has shipped containing your tracking number(s). The tracking number will be active within 24 hours.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
