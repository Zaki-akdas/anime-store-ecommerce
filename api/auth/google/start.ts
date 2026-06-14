import { allowCors, sendNoContent, sendJson, redirect } from '../../_lib/http';

type Req = { method?: string; headers?: Record<string, string | string[] | undefined> };
type Res = { status: (c:number)=>Res; json: (d:unknown)=>void; end: ()=>void; setHeader:(k:string,v:string)=>void };

export default function handler(req: Req, res: Res) {
	try {
		allowCors(res, req);
		if (req.method === 'OPTIONS') return sendNoContent(res, 200);
		if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed' });

		const clientId = process.env.GOOGLE_CLIENT_ID;
		if (!clientId) return sendJson(res, 500, { error: 'Google OAuth not configured' });

		const host = (req.headers?.host && (Array.isArray(req.headers.host) ? req.headers.host[0] : req.headers.host)) || 'aapex.vercel.app';
		const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1');
		const protocol = isLocal ? 'http' : 'https';
		const base = `${protocol}://${host}`;
		const redirectUri = process.env.GOOGLE_REDIRECT_URI || `${base}/api/auth/google/callback`;

		const state = Math.random().toString(36).slice(2);
		const scope = encodeURIComponent('openid email profile');
		const url = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${encodeURIComponent(clientId)}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}&state=${state}&prompt=consent`;

		return redirect(res, url, 302);
	} catch (e) {
		console.error('auth/google/start error', e);
		return sendJson(res, 500, { error: 'Internal error' });
	}
}
