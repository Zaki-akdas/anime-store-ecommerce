type ResLike = {
  setHeader: (name: string, value: string) => void;
};

type ReqLike = {
  headers?: Record<string, string | string[] | undefined>;
};

export function allowCors(res: ResLike, req?: ReqLike) {
  const rawOrigin = req?.headers?.origin;
  const origin = Array.isArray(rawOrigin) ? rawOrigin[0] : (rawOrigin || '');
  const isVercel = typeof origin === 'string' && /\.vercel\.app$/i.test(origin.replace(/^https?:\/\//, ''));
  const isLocal = origin === 'http://localhost:5173' || origin === 'http://127.0.0.1:5173';
  const allowedOrigins = [
    'https://aapex.vercel.app',
    'https://www.aapex.vercel.app',
  ];
  const finalOrigin: string = (isVercel || isLocal || allowedOrigins.includes(origin)) ? origin : 'https://aapex.vercel.app';
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Origin', finalOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

export function sendJson(res: any, code: number, body: unknown) {
  try {
    if (typeof res.status === 'function' && typeof res.json === 'function') {
      return res.status(code).json(body);
    }
  } catch {}
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export function sendNoContent(res: any, code = 200) {
  try {
    if (typeof res.status === 'function') {
      return res.status(code).end();
    }
  } catch {}
  res.statusCode = code;
  res.end();
}

export function redirect(res: any, url: string, code = 302) {
  res.statusCode = code;
  res.setHeader('Location', url);
  res.end();
}
