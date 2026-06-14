export async function createOrder(amountInPaise: number, currency = 'INR') {
  const res = await fetch('/api/payments/create-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: amountInPaise, currency })
  });
  if (!res.ok) throw new Error('Failed to create order');
  const data = await res.json();
  return data.order as { id: string; amount: number; currency: string };
}

export async function verifySignature(payload: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}) {
  const res = await fetch('/api/payments/verify-signature', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to verify signature');
  return (await res.json()) as { valid: boolean };
}
