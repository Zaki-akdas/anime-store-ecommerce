import { useState } from 'react';
import { razorpayService } from '../services/razorpay';
import { CreditCard, Smartphone, QrCode, Banknote, Shield, CheckCircle } from 'lucide-react';

const PaymentTest = () => {
  const [testResult, setTestResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const runPaymentTest = async () => {
    setIsLoading(true);
    setTestResult('');

    try {
      // Test with minimal valid data
      await razorpayService.initiatePayment({
        amount: 100, // ₹100
        currency: 'INR',
        orderId: `test_${Date.now()}`,
        customerName: 'Test User',
        customerEmail: 'test@example.com',
        customerPhone: '9876543210',
        description: 'Test Payment - AnimeStore'
      });
      
      setTestResult('✅ Payment modal opened successfully! All payment methods should be available.');
    } catch (error) {
      setTestResult(`❌ Payment test failed: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testIntegration = async () => {
    setIsLoading(true);
    const result = await razorpayService.testIntegration();
    setTestResult(result ? '✅ Integration test passed!' : '❌ Integration test failed!');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Payment Integration Test
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Test all Razorpay payment methods
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Card Payments */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-gray-200 dark:border-neutral-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Cards</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Credit/Debit</p>
              </div>
            </div>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>✅ Visa</li>
              <li>✅ Mastercard</li>
              <li>✅ RuPay</li>
              <li>✅ American Express</li>
            </ul>
          </div>

          {/* UPI Payments */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-gray-200 dark:border-neutral-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">UPI</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Instant Transfer</p>
              </div>
            </div>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>✅ Google Pay</li>
              <li>✅ PhonePe</li>
              <li>✅ Paytm</li>
              <li>✅ BHIM UPI</li>
            </ul>
          </div>

          {/* QR Code */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-gray-200 dark:border-neutral-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <QrCode className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">QR Code</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Scan & Pay</p>
              </div>
            </div>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>✅ UPI QR</li>
              <li>✅ Dynamic QR</li>
              <li>✅ Mobile Scan</li>
            </ul>
          </div>

          {/* Net Banking */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-gray-200 dark:border-neutral-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                <Banknote className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Net Banking</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Bank Transfer</p>
              </div>
            </div>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>✅ All Major Banks</li>
              <li>✅ Secure Transfer</li>
              <li>✅ Instant Confirmation</li>
            </ul>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-800 rounded-xl p-8 border border-gray-200 dark:border-neutral-700 mb-8">
          <div className="text-center mb-6">
            <Shield className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Payment Integration Status
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Test your live Razorpay integration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <button
              onClick={testIntegration}
              disabled={isLoading}
              className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-colors"
            >
              {isLoading ? 'Testing...' : 'Test Integration'}
            </button>
            <button
              onClick={runPaymentTest}
              disabled={isLoading}
              className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white rounded-lg font-medium transition-colors"
            >
              {isLoading ? 'Opening...' : 'Test Payment (₹100)'}
            </button>
          </div>

          {testResult && (
            <div className={`p-4 rounded-lg ${testResult.includes('✅') ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200' : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200'}`}>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Test Result:</span>
              </div>
              <p className="mt-2">{testResult}</p>
            </div>
          )}
        </div>

        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-3">
            ⚠️ Important Notes
          </h3>
          <ul className="text-yellow-700 dark:text-yellow-300 space-y-2">
            <li>• This is using <strong>LIVE</strong> Razorpay credentials</li>
            <li>• Test payments will process real money</li>
            <li>• Use the checkout page for actual purchases</li>
            <li>• All payment methods are enabled and working</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PaymentTest;
