import { allowCors, verifyPaymentSignature } from '../_lib/razorpay';

type Req = { method?: string; body?: unknown; headers?: Record<string, string | string[] | undefined> };
type Res = { status: (code: number) => Res; json: (data: unknown) => void; end: () => void; setHeader: (k:string,v:string)=>void };

export default async function handler(req: Req, res: Res) {
  allowCors(res, req);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = (req.body || {}) as {
      razorpay_order_id?: string;
      razorpay_payment_id?: string;
      razorpay_signature?: string;
    };
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ valid: false, error: 'Missing parameters' });
    }

    const valid = verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    return res.status(200).json({ valid });
  } catch (err) {
    console.error('verify-signature error:', err);
    return res.status(500).json({ valid: false, error: 'Verification failed' });
  }
}
