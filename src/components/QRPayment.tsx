import { useState } from 'react';
import { QrCode, Copy, ExternalLink } from 'lucide-react';

interface QRPaymentProps {
  amount: number;
  onPaymentComplete?: () => void;
}

const QRPayment = ({ amount }: QRPaymentProps) => {
  const [copied, setCopied] = useState(false);

  // Your QR code data - this would be the UPI ID or payment link
  const upiId = "salimuddinsaiyed3@paytm"; // Your actual UPI ID

  const handleCopyUPI = async () => {
    try {
      await navigator.clipboard.writeText(upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy UPI ID:', err);
    }
  };

  const formatINR = (price: number) => {
    return `₹${Math.round(price).toLocaleString('en-IN')}`;
  };

  const handlePayNow = () => {
    // Calculate amount in paise for Razorpay
    const finalAmountInPaise = Math.round(amount * 100);
    
    // Create Razorpay payment URL with amount
    const paymentUrl = `https://rzp.io/rzp/Eeqdrz7V?amount=${finalAmountInPaise}&description=AAPEX AnimeStore QR Payment - ${formatINR(amount)}`;
    
    // Open payment page in new tab
    const newWindow = window.open(paymentUrl, '_blank', 'noopener,noreferrer');
    
    if (!newWindow) {
      // Fallback if popup is blocked
      alert('Please allow popups for payment processing');
      // Create a temporary link for fallback
      const link = document.createElement('a');
      link.href = paymentUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl p-4 sm:p-6 border border-neutral-200 dark:border-neutral-700">
      <div className="text-center mb-4 sm:mb-6">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
          <QrCode className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
        </div>
        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-white mb-2">
          QR Code Payment
        </h3>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
          Scan QR code or pay directly {formatINR(amount)}
        </p>
      </div>

      {/* QR Code Display */}
      <div className="mb-4 sm:mb-6">
        <div className="bg-white p-3 sm:p-4 rounded-lg border-2 border-neutral-200 dark:border-neutral-600 mx-auto w-fit">
          <div className="w-48 h-48 sm:w-64 sm:h-64 bg-white rounded-lg flex items-center justify-center">
            {/* Your QR Code Image */}
            <img 
              src="/images/QrCode.jpeg" 
              alt="QR Code Payment - SAIYED SALIMUDDEN RIYAZUDDIN" 
              className="w-full h-full object-contain rounded-lg"
              onError={(e) => {
                // Fallback if image doesn't load
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="text-center hidden">
              <QrCode className="w-24 h-24 sm:w-32 sm:h-32 text-neutral-400 dark:text-neutral-500 mx-auto mb-2" />
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Scan with any UPI app
              </p>
              <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-2">
                QR code not available
              </p>
            </div>
          </div>
        </div>
        <div className="text-center mt-3">
          <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            SAIYED SALIMUDDEN RIYAZUDDIN
          </p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Powered by Razorpay • BHIM UPI
          </p>
        </div>
      </div>

      {/* UPI ID Section */}
      <div className="mb-4 sm:mb-6">
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
          UPI ID
        </label>
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <div className="flex-1 w-full p-3 bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 rounded-lg">
            <p className="text-sm font-mono text-neutral-900 dark:text-white break-all">
              {upiId}
            </p>
          </div>
          <button
            onClick={handleCopyUPI}
            className="w-full sm:w-auto px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
            title="Copy UPI ID"
          >
            {copied ? <Copy className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span className="text-sm">{copied ? 'Copied!' : 'Copy UPI'}</span>
          </button>
        </div>
      </div>

      {/* Payment Apps */}
      <div className="mb-4 sm:mb-6">
        <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">
          Supported Apps
        </p>
        <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
          {['Google Pay', 'PhonePe', 'Paytm', 'BHIM', 'Amazon Pay'].map((app) => (
            <span
              key={app}
              className="px-2 py-1 sm:px-3 bg-neutral-100 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-full text-xs"
            >
              {app}
            </span>
          ))}
        </div>
      </div>

      {/* Payment Instructions */}
      <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
          Payment Options:
        </h4>
        <ol className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
          <li>1. Scan the QR code with any UPI app</li>
          <li>2. Or copy the UPI ID: {upiId}</li>
          <li>3. Enter amount: <span className="font-semibold">{formatINR(amount)}</span></li>
          <li>4. Or click "Pay Now" for direct payment</li>
        </ol>
      </div>

      {/* Direct Payment Button */}
      <button
        onClick={handlePayNow}
        className="w-full py-3 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 text-sm sm:text-base"
      >
        <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
        <span>Pay Now {formatINR(amount)}</span>
      </button>

      <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center mt-2 sm:mt-3">
        Click "Pay Now" to open secure Razorpay payment page
      </p>
    </div>
  );
};

export default QRPayment;
