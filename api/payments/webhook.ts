import { allowCors, verifyWebhookSignature } from '../_lib/razorpay';

export const config = {
  api: {
    bodyParser: false, // We need raw body for signature verification
  },
};

type Req = { method?: string; headers?: Record<string, string | string[] | undefined>; on: (event: 'data'|'end'|'error', cb: (chunk?: unknown)=>void)=>void };
type Res = { status: (code: number) => Res; json: (data: unknown) => void; end: () => void; setHeader: (k:string,v:string)=>void };

function getRawBody(req: Req): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = '';
  req.on('data', (chunk) => (data += chunk as unknown as string));
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

export default async function handler(req: Req, res: Res) {
  allowCors(res, req);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const rawBody = await getRawBody(req);
  const headers = (req.headers || {}) as unknown as import('http').IncomingHttpHeaders;
  const valid = verifyWebhookSignature(rawBody, headers);
    if (!valid) {
      return res.status(400).json({ error: 'Invalid signature' });
    }

    const event = JSON.parse(rawBody);
    // TODO: store event in DB or update order status
    console.log('Razorpay webhook received:', event.event, event.payload?.payment?.entity?.id);

    return res.status(200).json({ received: true });
  } catch (err) {
    console.error('webhook error:', err);
    return res.status(500).json({ error: 'Webhook processing failed' });
  }
}
