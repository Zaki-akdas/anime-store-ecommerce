// Simple Razorpay Service for Testing
// This version avoids the API errors by using minimal configuration

import { convertUSDToINR } from '../utils/currency';

interface PaymentOptions {
  amount: number;
  currency: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  description: string;
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

class SimpleRazorpayService {
  private keyId: string;
  private isScriptLoaded: boolean = false;

  constructor() {
    this.keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
    if (!this.keyId) {
      console.error('❌ Razorpay Key ID not found in environment variables');
    } else {
      console.log('✅ Razorpay Key ID loaded:', this.keyId.substring(0, 8) + '...');
    }
  }

  /**
   * Load Razorpay script dynamically
   */
  private async loadRazorpayScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.isScriptLoaded) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        this.isScriptLoaded = true;
        console.log('✅ Razorpay script loaded successfully');
        resolve();
      };
      script.onerror = () => {
        console.error('❌ Failed to load Razorpay script');
        reject(new Error('Failed to load Razorpay script'));
      };
      
      document.head.appendChild(script);
    });
  }

  /**
   * Initiate simple Razorpay payment (without order API)
   */
  async initiatePayment(options: PaymentOptions): Promise<void> {
    try {
      console.log('🚀 Initiating simple Razorpay payment...');
      
      // Validate key first
      if (!this.keyId) {
        throw new Error('Razorpay Key ID is not configured');
      }
      
      // Validate input parameters
      if (!options.amount || options.amount <= 0) {
        throw new Error('Invalid amount specified');
      }
      
      // Convert USD to INR and validate
      const inrAmount = convertUSDToINR(options.amount);
      const amountInPaise = Math.round(inrAmount * 100);
      
      if (amountInPaise < 100) {
        throw new Error('Amount must be at least ₹1');
      }
      
      // Validate and clean customer details
      const customerName = options.customerName?.trim() || 'Customer';
      const customerEmail = options.customerEmail?.trim() || 'customer@aapex.com';
      const customerPhone = options.customerPhone?.replace(/[^0-9]/g, '') || '';
      
      console.log('Payment details:', { 
        amountUSD: options.amount, 
        amountINR: inrAmount, 
        amountPaise: amountInPaise,
        customer: customerName 
      });
      
      // Step 1: Load Razorpay script
      await this.loadRazorpayScript();

      // Step 2: Configure minimal Razorpay options (no order_id to avoid API calls)
      const razorpayOptions = {
        key: this.keyId,
        amount: amountInPaise,
        currency: 'INR',
        name: 'AAPEX Anime Store',
        description: options.description || 'Purchase from AAPEX Anime Store',
        image: '/images/webimage/favicon.png',
        
        // Customer details
        prefill: {
          name: customerName,
          email: customerEmail,
          ...(customerPhone.length === 10 && { contact: customerPhone })
        },
        
        // Minimal method configuration
        method: {
          card: true,
          netbanking: true,
          wallet: true,
          upi: true
        },
        
        // Theme
        theme: {
          color: '#3b82f6'
        },
        
        // Modal configuration
        modal: {
          ondismiss: () => {
            console.log('💔 Payment was cancelled by user');
            window.dispatchEvent(new CustomEvent('paymentDismissed'));
          }
        },
        
        // Payment success handler
        handler: (response: RazorpayResponse) => {
          console.log('✅ Payment successful!', response);
          
          // Dispatch success event
          window.dispatchEvent(new CustomEvent('paymentSuccess', {
            detail: {
              paymentId: response.razorpay_payment_id,
              orderId: response.razorpay_order_id || `manual_${Date.now()}`,
              amount: options.amount,
              currency: options.currency
            }
          }));
        }
      };

      // Step 3: Open Razorpay checkout
      if (typeof (window as any).Razorpay === 'undefined') {
        throw new Error('Razorpay SDK not loaded');
      }
      
      const razorpay = new (window as any).Razorpay(razorpayOptions);
      
      razorpay.on('payment.failed', (response: any) => {
        console.error('❌ Payment failed:', response.error);
        window.dispatchEvent(new CustomEvent('paymentError', {
          detail: {
            error: response.error.description || 'Payment failed',
            timestamp: new Date().toISOString()
          }
        }));
      });

      razorpay.open();
      console.log('✅ Razorpay checkout opened');
      
    } catch (error) {
      console.error('💥 Payment initiation failed:', error);
      window.dispatchEvent(new CustomEvent('paymentError', {
        detail: {
          error: (error as Error).message,
          timestamp: new Date().toISOString()
        }
      }));
    }
  }
}

// Export singleton instance
export const simpleRazorpayService = new SimpleRazorpayService();

// Export class for advanced usage
export { SimpleRazorpayService };
