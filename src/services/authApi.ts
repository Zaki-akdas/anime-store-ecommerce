export function startGoogleOAuthRedirect() {
  // Use production API when running locally; otherwise same-origin
  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  const base = isLocal
    ? (import.meta.env.VITE_PROD_BASE_URL as string) || 'https://aapex.vercel.app'
    : window.location.origin;
  window.location.href = `${base}/api/auth/google/start`;
}

export async function getMe() {
  const resp = await fetch('/api/auth/me', { credentials: 'include' });
  if (!resp.ok) return { authenticated: false };
  return resp.json();
}

export async function logout() {
  const resp = await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
  if (!resp.ok) throw new Error('Logout failed');
  return resp.json();
}
