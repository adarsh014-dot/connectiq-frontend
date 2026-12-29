// Small helper to call the ConnectIQ backend.
// The base URL comes from VITE_API_URL in .env (default http://localhost:8000).
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function api(path, options = {}) {
  const token = localStorage.getItem('connectiq_token');
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

export async function checkHealth() {
  try {
    const data = await api('/api/health');
    return data.status === 'ok';
  } catch {
    return false;
  }
}
