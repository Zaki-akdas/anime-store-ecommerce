import { allowCors, sendJson, sendNoContent, redirect } from '../../_lib/http';
import { createSessionToken, setCookie, SESSION_COOKIE, type SessionUser } from '../../_lib/session';

type Req = { method?: string; headers?: Record<string, string | string[] | undefined>; url?: string };
type Res = { status?: (c:number)=>Res; json?: (d:unknown)=>void; end: ()=>void; setHeader:(k:string,v:string)=>void; statusCode?: number };

async function exchangeCodeForTokens(code: string, redirectUri: string) {
  const clientId = process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) throw new Error('Google OAuth not configured');

  const body = new URLSearchParams({
    code,
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: redirectUri,
    grant_type: 'authorization_code',
  });

  const resp = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!resp.ok) throw new Error('Token exchange failed');
  return resp.json() as Promise<{ id_token: string; access_token: string; expires_in: number }>;
}

async function getUserInfo(accessToken: string) {
  const resp = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!resp.ok) throw new Error('Failed to fetch user info');
  return resp.json() as Promise<{ id: string; name: string; email: string; picture?: string }>;
}

export default async function handler(req: Req, res: Res) {
  try {
    allowCors(res, req);
    if (req.method === 'OPTIONS') return sendNoContent(res, 200);
    if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed' });
    const url = new URL(req.url || '', 'https://aapex.vercel.app');
    const code = url.searchParams.get('code');
    const error = url.searchParams.get('error');
    const host = (req.headers?.host && (Array.isArray(req.headers.host) ? req.headers.host[0] : req.headers.host)) || 'aapex.vercel.app';
    const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1');
    const protocol = isLocal ? 'http' : 'https';
    const base = `${protocol}://${host}`;
    const redirectUri = process.env.GOOGLE_REDIRECT_URI || `${base}/api/auth/google/callback`;

  if (error) return sendJson(res, 400, { error });
  if (!code) return sendJson(res, 400, { error: 'Missing code' });

    const tokens = await exchangeCodeForTokens(code, redirectUri);
    const info = await getUserInfo(tokens.access_token);

    const user: SessionUser = {
      id: info.id,
      name: info.name,
      email: info.email,
      avatar: info.picture,
      provider: 'google',
    };

    const jwt = await createSessionToken(user, 60 * 60 * 24); // 24h
    setCookie(res, SESSION_COOKIE, jwt, { httpOnly: true, secure: true, sameSite: 'Lax', maxAge: 60 * 60 * 24 });

    // Redirect to app home after login
  return redirect(res, '/', 302);
  } catch (e) {
    console.error('google callback error', e);
  return sendJson(res, 500, { error: 'Auth failed' });
  }
}
