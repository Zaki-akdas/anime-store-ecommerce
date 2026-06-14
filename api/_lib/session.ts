import { SignJWT, jwtVerify } from 'jose';

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: 'google';
};

const ALG = 'HS256';
const SESSION_COOKIE = 'session';

function getSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error('SESSION_SECRET is not set');
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(user: SessionUser, ttlSeconds = 60 * 60 * 24): Promise<string> {
  const jwt = await new SignJWT({ user })
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(ttlSeconds)
    .sign(getSecret());
  return jwt;
}

export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return (payload as any).user as SessionUser;
  } catch {
    return null;
  }
}

export function setCookie(res: any, name: string, value: string, options: { maxAge?: number; path?: string; secure?: boolean; httpOnly?: boolean; sameSite?: 'Strict'|'Lax'|'None' } = {}) {
  const parts = [
    `${name}=${value}`,
    `Path=${options.path || '/'}`,
    `SameSite=${options.sameSite || 'Lax'}`,
    options.httpOnly !== false ? 'HttpOnly' : undefined,
    options.secure !== false ? 'Secure' : undefined,
    options.maxAge ? `Max-Age=${options.maxAge}` : undefined,
  ].filter(Boolean);
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function clearCookie(res: any, name: string) {
  setCookie(res, name, '', { maxAge: 0 });
}

export { SESSION_COOKIE };
