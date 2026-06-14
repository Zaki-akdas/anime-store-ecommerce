export function allowCors(res, req) {
  const rawOrigin = req && req.headers ? req.headers.origin : undefined;
  const origin = Array.isArray(rawOrigin) ? rawOrigin[0] : (rawOrigin || '');
  const isVercel = typeof origin === 'string' && /\.vercel\.app$/i.test(origin.replace(/^https?:\/\//, ''));
  const isLocal = origin === 'http://localhost:5173' || origin === 'http://127.0.0.1:5173';
  const allowedOrigins = [
    'https://aapex.vercel.app',
    'https://www.aapex.vercel.app',
  ];
  const finalOrigin = (isVercel || isLocal || allowedOrigins.includes(origin)) ? origin : 'https://aapex.vercel.app';
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Origin', finalOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}
