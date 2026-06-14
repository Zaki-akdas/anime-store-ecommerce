import Razorpay from 'razorpay';
import type { IncomingHttpHeaders } from 'http';
import crypto from 'crypto';

// HTTP helpers moved to _lib/http.ts to avoid importing this file (which depends on Razorpay)
// in lightweight endpoints like auth.

export function getRazorpayClient() {
  const key_id = process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET || process.env.VITE_RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    throw new Error('Razorpay credentials are not configured');
  }

  return new Razorpay({ key_id, key_secret });
}

export function verifyPaymentSignature(orderId: string, paymentId: string, receivedSignature: string) {
  const secret = process.env.RAZORPAY_KEY_SECRET || process.env.VITE_RAZORPAY_KEY_SECRET;
  if (!secret) return false;
  const payload = `${orderId}|${paymentId}`;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return expected === receivedSignature;
}

export function verifyWebhookSignature(rawBody: string, headers: IncomingHttpHeaders) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret) return false;
  const signature = headers['x-razorpay-signature'] as string | undefined;
  if (!signature) return false;
  const expected = crypto.createHmac('sha256', webhookSecret).update(rawBody).digest('hex');
  return expected === signature;
}

// allowCors is now in _lib/http.ts
