import { allowCors } from '../_lib/http';
import { clearCookie, SESSION_COOKIE } from '../_lib/session';

type Req = { method?: string; headers?: Record<string, string | string[] | undefined> };
type Res = { status: (c:number)=>Res; json: (d:unknown)=>void; end: ()=>void; setHeader:(k:string,v:string)=>void };

export default function handler(req: Req, res: Res) {
  allowCors(res, req);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  clearCookie(res, SESSION_COOKIE);
  return res.status(200).json({ ok: true });
}
