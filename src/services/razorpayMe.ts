// Razorpay.me Quick Payment Service
interface QuickPaymentOptions {
  amount: number;
  description?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
}

class RazorpayMeService {
  private baseLink: string;
  private merchantId: string;

  constructor() {
    this.baseLink = 'rzp.io/rzp/Eeqdrz7V';
    this.merchantId = import.meta.env.VITE_MERCHANT_ID || 'Eeqdrz7V';
  }

  /**
   * Generate Razorpay.me payment link
   */
  generatePaymentLink(options: QuickPaymentOptions): string {
    const baseUrl = `https://${this.baseLink}`;
    const params = new URLSearchParams();

    // Amount in paise (multiply by 100)
    params.append('amount', (options.amount * 100).toString());

    if (options.description) {
      params.append('description', options.description);
    }

    if (options.customerName) {
      params.append('name', options.customerName);
    }

    if (options.customerEmail) {
      params.append('email', options.customerEmail);
    }

    if (options.customerPhone) {
      params.append('contact', options.customerPhone);
    }

    return `${baseUrl}?${params.toString()}`;
  }

  /**
   * Open Razorpay.me payment in new tab
   */
  openPayment(): void {
    // Use your direct Razorpay payment link
    const paymentUrl = `https://${this.baseLink}`;
    
    console.log('🚀 Opening Razorpay payment:', paymentUrl);
    
    // Open in new tab
    const newWindow = window.open(paymentUrl, '_blank', 'noopener,noreferrer');
    
    if (!newWindow) {
      // Fallback if popup is blocked
      alert('Please allow popups for payment processing');
      window.location.href = paymentUrl;
    }
  }

  /**
   * Get QR code for payment
   */
  getQRCodeUrl(options: QuickPaymentOptions): string {
    const paymentLink = this.generatePaymentLink(options);
    
    // Generate QR code using a free service
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(paymentLink)}`;
  }

  /**
   * Share payment link via various methods
   */
  sharePaymentLink(options: QuickPaymentOptions, method: 'whatsapp' | 'sms' | 'email' | 'copy'): void {
    const paymentLink = this.generatePaymentLink(options);
    const message = `Payment Request: ${options.description || 'AnimeStore Purchase'} - Amount: ₹${options.amount}. Pay here: ${paymentLink}`;

    switch (method) {
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
        break;
      
      case 'sms':
        window.open(`sms:?body=${encodeURIComponent(message)}`, '_blank');
        break;
      
      case 'email':
        window.open(`mailto:?subject=Payment Request&body=${encodeURIComponent(message)}`, '_blank');
        break;
      
      case 'copy':
        navigator.clipboard.writeText(paymentLink).then(() => {
          alert('Payment link copied to clipboard!');
        }).catch(() => {
          alert(`Payment link: ${paymentLink}`);
        });
        break;
    }
  }

  /**
   * Create payment button HTML
   */
  createPaymentButton(options: QuickPaymentOptions, buttonText: string = 'Pay Now'): string {
    const paymentLink = this.generatePaymentLink(options);
    
    return `
      <a href="${paymentLink}" 
         target="_blank" 
         rel="noopener noreferrer"
         style="
           display: inline-block;
           background-color: #6366f1;
           color: white;
           padding: 12px 24px;
           text-decoration: none;
           border-radius: 8px;
           font-weight: 600;
           font-family: system-ui, -apple-system, sans-serif;
           transition: background-color 0.2s;
         "
         onmouseover="this.style.backgroundColor='#5855eb'"
         onmouseout="this.style.backgroundColor='#6366f1'">
        ${buttonText}
      </a>
    `;
  }

  /**
   * Validate payment amount
   */
  validateAmount(amount: number): boolean {
    return amount > 0 && amount <= 500000; // Max ₹5,00,000
  }

  /**
   * Get merchant info
   */
  getMerchantInfo() {
    return {
      merchantId: this.merchantId,
      paymentLink: this.baseLink,
      supportedMethods: [
        'Credit/Debit Cards',
        'UPI',
        'Net Banking',
        'Wallets',
        'QR Code'
      ]
    };
  }
}

export const razorpayMeService = new RazorpayMeService();
export { RazorpayMeService };
