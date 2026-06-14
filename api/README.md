# Serverless Payment API (Vercel)

Endpoints:
- POST /api/payments/create-order — body: { amount (paise), currency }
- POST /api/payments/verify-signature — body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
- POST /api/payments/webhook — raw JSON, requires env RAZORPAY_WEBHOOK_SECRET

Env vars required on server:
- RAZORPAY_KEY_ID
- RAZORPAY_KEY_SECRET
- RAZORPAY_WEBHOOK_SECRET (for webhooks)

These can be configured in Vercel Project Settings → Environment Variables. Do not expose secrets via VITE_ in client.
