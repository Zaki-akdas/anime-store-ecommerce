import { RefreshCw, Calendar, XCircle } from 'lucide-react';

const CancellationRefund = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-4">
            <RefreshCw className="w-8 h-8 text-accent-600" />
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
              Cancellation and Refund Policy
            </h1>
          </div>
          <div className="flex items-center space-x-4 text-sm text-neutral-600 dark:text-neutral-400 mb-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Last updated on Jul 22 2025</span>
            </div>
          </div>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Our clear and simple cancellation and refund policy
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          
          {/* Main Policy Statement */}
          <section>
            <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-8 border border-red-200 dark:border-red-800 text-center">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <XCircle className="w-12 h-12 text-red-600" />
              </div>
              <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">
                No Cancellations & Refunds
              </h2>
              <p className="text-xl text-red-700 dark:text-red-300 font-semibold">
                No cancellations & Refunds are entertained
              </p>
            </div>
          </section>

          {/* Additional Information */}
          <section>
            <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
                Important Notice
              </h3>
              <div className="text-neutral-700 dark:text-neutral-300 space-y-3">
                <p>
                  Please note that as per our policy, we do not accept any cancellation requests or provide refunds for any orders placed on our website.
                </p>
                <p>
                  We recommend that you carefully review your order details, including product specifications, quantities, and delivery address before completing your purchase.
                </p>
                <p>
                  By placing an order on our website, you acknowledge and agree to this no cancellation and no refund policy.
                </p>
              </div>
            </div>
          </section>

          {/* What to Consider Before Ordering */}
          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-6">
              Before You Order
            </h2>
            <div className="grid gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">✓ Double-check product details</h4>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">Review all product specifications, images, and descriptions carefully.</p>
              </div>
              
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">✓ Verify delivery address</h4>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">Ensure your shipping address is correct and complete.</p>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">✓ Confirm quantities</h4>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">Make sure you have selected the correct quantity for each item.</p>
              </div>
              
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 border border-orange-200 dark:border-orange-800">
                <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">✓ Review total amount</h4>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">Check your total order amount including taxes and shipping charges.</p>
              </div>
            </div>
          </section>
        </div>

        {/* Contact Information */}
        <div className="mt-12 bg-gradient-to-r from-accent-50 to-anime-50 dark:from-neutral-800 dark:to-neutral-800 rounded-xl p-6 border border-accent-200 dark:border-neutral-700">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            Questions About Our Policy?
          </h3>
          <p className="text-neutral-700 dark:text-neutral-300 mb-4">
            If you have any questions about our cancellation and refund policy, please contact us:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-neutral-600 dark:text-neutral-400">
            <div>
              <p><strong>Business Name:</strong> SAIYED SALIMUDDEN RIYAZUDDIN</p>
              <p><strong>Address:</strong> kasba mohalla, olpad, surat Surat GUJARAT 394540</p>
            </div>
            <div>
              <p><strong>Email:</strong> support@animestore.com</p>
              <p><strong>Phone:</strong> +91 (555) 123-4567</p>
              <p><strong>Hours:</strong> Mon-Fri 9AM-6PM IST</p>
            </div>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <a
              href="/contact"
              className="px-4 py-2 bg-accent-600 hover:bg-accent-700 text-white rounded-lg transition-colors font-medium text-center"
            >
              Contact Us
            </a>
            <a
              href="mailto:support@animestore.com"
              className="px-4 py-2 bg-white dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-600 rounded-lg transition-colors font-medium text-center"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancellationRefund;
