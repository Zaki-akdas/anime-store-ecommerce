import { allowCors } from '../_lib/http';
import { verifySessionToken, SESSION_COOKIE } from '../_lib/session';

type Req = { method?: string; headers?: Record<string, string | string[] | undefined> };
type Res = { status: (c:number)=>Res; json: (d:unknown)=>void; end: ()=>void; setHeader:(k:string,v:string)=>void };

export default async function handler(req: Req, res: Res) {
  allowCors(res, req);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const rawCookie = req.headers?.cookie;
  const cookieStr = Array.isArray(rawCookie) ? rawCookie.join('; ') : (rawCookie || '');
  const cookie = cookieStr.split(';').find((c) => c.trim().startsWith(`${SESSION_COOKIE}=`));
  const token = cookie ? cookie.split('=')[1] : '';
  const user = token ? await verifySessionToken(token) : null;
  if (!user) return res.status(401).json({ authenticated: false });
  return res.status(200).json({ authenticated: true, user });
}
