import { RefreshCw, Clock, Shield } from 'lucide-react';

const Returns = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Returns & Exchanges
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Easy returns and exchanges for your anime merchandise
          </p>
        </div>

        {/* Return Policy */}
        <div className="grid gap-6 mb-12">
          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center space-x-3 mb-4">
              <RefreshCw className="w-6 h-6 text-accent-600" />
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
                30-Day Return Policy
              </h2>
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 mb-2">
              Return any item within 30 days of purchase for a full refund
            </p>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center space-x-3 mb-4">
              <Clock className="w-6 h-6 text-accent-600" />
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
                Quick Processing
              </h2>
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 mb-2">
              Returns processed within 3-5 business days
            </p>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-6 h-6 text-accent-600" />
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
                Quality Guaranteed
              </h2>
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 mb-2">
              We guarantee the quality of all our products
            </p>
          </div>
        </div>

        {/* Return Process */}
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              How to Return an Item
            </h2>
            <div className="text-neutral-700 dark:text-neutral-300 space-y-4">
              <ol className="list-decimal list-inside space-y-2">
                <li>Contact our customer service team</li>
                <li>Package the item in its original packaging</li>
                <li>Include the original receipt or order confirmation</li>
                <li>Ship the item back to our return center</li>
                <li>Receive your refund within 3-5 business days</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Return Conditions
            </h2>
            <div className="text-neutral-700 dark:text-neutral-300 space-y-4">
              <ul className="list-disc list-inside space-y-2">
                <li>Items must be in original condition</li>
                <li>Original packaging must be included</li>
                <li>Items must be returned within 30 days</li>
                <li>Custom or personalized items cannot be returned</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Returns;
