// Razorpay Payment Service
// Implements the Standard Checkout flow as per Razorpay documentation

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
  razorpay_order_id: string;
  razorpay_signature: string;
}

class RazorpayService {
  private keyId: string;
  private isScriptLoaded: boolean = false;

  constructor() {
    this.keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
    if (!this.keyId) {
      console.error('❌ Razorpay Key ID not found in environment variables');
      console.log('Available env vars:', Object.keys(import.meta.env));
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
   * Create order for Razorpay (simplified for demo)
   * NOTE: In production, this MUST be done on your backend server
   */
  private async createSimplifiedOrder(usdAmount: number): Promise<{ amount: number; currency: string }> {
    try {
      // Convert USD to INR
      const inrAmount = convertUSDToINR(usdAmount);
      
      // Validate amount
      if (isNaN(inrAmount) || inrAmount <= 0) {
        throw new Error('Invalid amount for order creation');
      }
      
      const amountInPaise = Math.round(inrAmount * 100);
      
      // Validate minimum amount (Razorpay minimum is 1 INR = 100 paise)
      if (amountInPaise < 100) {
        throw new Error('Amount must be at least ₹1');
      }
      
      console.log('📝 Order prepared:', { 
        originalUSD: usdAmount, 
        convertedINR: inrAmount, 
        amountInPaise: amountInPaise
      });
      
      return {
        amount: amountInPaise,
        currency: 'INR'
      };
    } catch (error) {
      console.error('❌ Error preparing order:', error);
      throw new Error('Failed to prepare order. Please try again.');
    }
  }

  /**
   * Verify payment signature (should be done on server)
   * This is a client-side mock - in production, verify on your backend
   */
  private verifyPayment(response: RazorpayResponse): boolean {
    // Mock verification - replace with actual server-side verification
    console.log('🔍 Mock payment verification:', response);
    return true; // Always return true for demo purposes
  }

  /**
   * Initiate Razorpay payment
   */
  async initiatePayment(options: PaymentOptions): Promise<void> {
    try {
      console.log('🚀 Initiating Razorpay payment...');
      
      // Validate key first
      if (!this.keyId) {
        throw new Error('Razorpay Key ID is not configured');
      }
      
      // Validate input parameters
      if (!options.amount || options.amount <= 0) {
        throw new Error('Invalid amount specified');
      }
      
      // Validate and clean customer details
      const customerName = options.customerName?.trim() || 'Customer';
      const customerEmail = options.customerEmail?.trim() || 'customer@aapex.com';
      const customerPhone = options.customerPhone?.replace(/[^0-9]/g, '') || '';
      
      if (customerPhone && customerPhone.length !== 10) {
        console.warn('Invalid phone number length, clearing phone');
      }
      
      console.log('Customer details:', { customerName, customerEmail, customerPhone: customerPhone.substring(0, 5) + '...' });
      
      // Step 1: Load Razorpay script
      await this.loadRazorpayScript();

      // Step 2: Prepare order data (simplified for demo)
      const orderData = await this.createSimplifiedOrder(options.amount);
      
      // Additional validation for order
      if (!orderData.amount || orderData.amount < 100) {
        throw new Error('Invalid order amount - minimum ₹1 required');
      }

      // Step 3: Configure Razorpay options with minimal configuration to avoid API errors
      const razorpayOptions = {
        key: this.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'AAPEX Anime Store',
        description: options.description || 'Purchase from AAPEX Anime Store',
        image: '/images/webimage/favicon.png', // Your company logo
        
        // Customer details
        prefill: {
          name: customerName,
          email: customerEmail,
          ...(customerPhone.length === 10 && { contact: customerPhone })
        },
        
        // Simplified method configuration to avoid API errors
        method: {
          card: true,
          netbanking: true,
          wallet: true,
          upi: true,
          paylater: false
        },
        
        // Theme customization
        theme: {
          color: '#3b82f6' // Blue color matching your brand
        },
        
        // Modal configuration
        modal: {
          ondismiss: () => {
            console.log('💔 Payment was cancelled by user');
            window.dispatchEvent(new CustomEvent('paymentDismissed'));
          },
          escape: true,
          backdropclose: false
        },
        
        // Payment success handler
        handler: (response: RazorpayResponse) => {
          console.log('✅ Payment successful!', response);
          
          // Step 4: Verify payment (should be done on server)
          if (this.verifyPayment(response)) {
            // Dispatch success event
            window.dispatchEvent(new CustomEvent('paymentSuccess', {
              detail: {
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id || `manual_${Date.now()}`,
                signature: response.razorpay_signature,
                amount: options.amount,
                currency: options.currency
              }
            }));
          } else {
            console.error('❌ Payment verification failed');
            this.handlePaymentError(new Error('Payment verification failed'));
          }
        }
      };

      // Step 5: Open Razorpay checkout
      if (typeof (window as any).Razorpay === 'undefined') {
        throw new Error('Razorpay SDK not loaded');
      }
      
      const razorpay = new (window as any).Razorpay(razorpayOptions);
      
      razorpay.on('payment.failed', (response: any) => {
        console.error('❌ Payment failed:', response.error);
        this.handlePaymentError(new Error(response.error.description || 'Payment failed'));
      });

      razorpay.open();
      console.log('✅ Razorpay checkout opened');
      
    } catch (error) {
      console.error('💥 Payment initiation failed:', error);
      this.handlePaymentError(error as Error);
    }
  }

  /**
   * Handle payment errors
   */
  private handlePaymentError(error: Error): void {
    window.dispatchEvent(new CustomEvent('paymentError', {
      detail: {
        error: error.message,
        timestamp: new Date().toISOString()
      }
    }));
  }

  /**
   * Test Razorpay integration
   */
  async testIntegration(): Promise<boolean> {
    try {
      console.log('🧪 Testing Razorpay integration...');
      
      // Test environment variables
      if (!this.keyId) {
        console.error('❌ Razorpay Key ID not configured');
        return false;
      }
      console.log('✅ Razorpay Key ID configured:', this.keyId);

      // Test script loading
      await this.loadRazorpayScript();
      
      // Test Razorpay object availability
      if (typeof (window as any).Razorpay === 'undefined') {
        console.error('❌ Razorpay object not available');
        return false;
      }
      console.log('✅ Razorpay object available');

      console.log('🎉 Razorpay integration test passed!');
      return true;
      
    } catch (error) {
      console.error('❌ Razorpay integration test failed:', error);
      return false;
    }
  }
}

// Export singleton instance
export const razorpayService = new RazorpayService();

// Export class for advanced usage
export { RazorpayService };
