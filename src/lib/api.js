// API client — talks to Netlify Functions at /api/* (same origin, no IP needed).
function token() { return localStorage.getItem('token'); }

async function req(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const t = token();
  if (t) headers.Authorization = `Bearer ${t}`;
  const res = await fetch(`/api${path}`, {
    method, headers, body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const api = {
  register: (name, email, password) => req('/register', { method: 'POST', body: { name, email, password } }),
  login: (email, password) => req('/login', { method: 'POST', body: { email, password } }),
  me: () => req('/me'),
  updateProfile: (p) => req('/profile', { method: 'PUT', body: p }),
  matches: () => req('/matches'),
  connections: () => req('/connections'),
  sendRequest: (recipientId) => req('/connections', { method: 'POST', body: { recipientId } }),
  respond: (id, action) => req(`/connections?id=${id}`, { method: 'PATCH', body: { action } }),
};
