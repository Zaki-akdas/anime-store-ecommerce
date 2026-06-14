import { useEffect } from 'react';
import { FileText, ExternalLink } from 'lucide-react';

const Terms = () => {
  useEffect(() => {
    // Redirect immediately to Razorpay privacy policy (same as privacy policy)
    window.open('https://merchant.razorpay.com/policy/Qw8X2K0pOhGQqi/privacy', '_blank');
  }, []);

  const handleRedirectNow = () => {
    window.open('https://merchant.razorpay.com/policy/Qw8X2K0pOhGQqi/privacy', '_blank');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center px-4">
        <div className="mb-8">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
            Terms of Service
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Redirecting you to our terms and privacy policy page...
          </p>
        </div>

        <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700 mb-6">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-neutral-700 dark:text-neutral-300 mb-2">
            Opening terms of service...
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-500">
            If the page doesn't open automatically, click the button below
          </p>
        </div>

        <button
          onClick={handleRedirectNow}
          className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
        >
          <span>Go Now</span>
          <ExternalLink className="w-4 h-4" />
        </button>

        <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-4">
          You will be redirected to: merchant.razorpay.com
        </p>
      </div>
    </div>
  );
};

export default Terms;
