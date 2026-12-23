/**
 * CMS admin auth — talks to the backend team's API.
 *
 * Set the API base in `.env`:
 *   VITE_CMS_API_URL=https://cms.example.com
 * The login endpoint is POST {VITE_CMS_API_URL}/auth/login
 * with { email, password } and is expected to return { token }.
 * The token is stored in this browser only (localStorage).
 */

const API_BASE = (import.meta.env.VITE_CMS_API_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export const CMS_API_CONFIGURED = API_BASE.length > 0;
export const CMS_TOKEN_KEY = 'lmc_admin_token';
export const CMS_EMAIL_KEY = 'lmc_admin_email';

export function getStoredSession(): { token: string; email: string } | null {
  const token = localStorage.getItem(CMS_TOKEN_KEY);
  const email = localStorage.getItem(CMS_EMAIL_KEY) ?? '';
  return token ? { token, email } : null;
}

export function clearStoredSession() {
  localStorage.removeItem(CMS_TOKEN_KEY);
  localStorage.removeItem(CMS_EMAIL_KEY);
}

export async function cmsLogin(email: string, password: string): Promise<{ token: string }> {
  if (!CMS_API_CONFIGURED) {
    throw new Error('CMS backend not connected yet. Ask the backend team for the API URL.');
  }
  let res: Response;
  try {
    res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    throw new Error('Could not reach the CMS server. Check the connection and try again.');
  }
  let data: { token?: string; message?: string } = {};
  try {
    data = (await res.json()) as typeof data;
  } catch {
    // non-JSON response — fall through to the status check below
  }
  if (!res.ok || !data.token) {
    throw new Error(data.message || 'Sign-in failed. Check your email and password.');
  }
  localStorage.setItem(CMS_TOKEN_KEY, data.token);
  localStorage.setItem(CMS_EMAIL_KEY, email);
  return { token: data.token };
}
