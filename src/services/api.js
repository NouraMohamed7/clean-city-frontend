// Thin fetch wrapper around the Laravel API.
// Set VITE_API_URL at build time to point at another backend.
const BASE = (import.meta.env.VITE_API_URL || 'https://cleancity-api-nn5u.onrender.com').replace(/\/+$/, '')

async function request(path, options = {}) {
  const res = await fetch(`${BASE}/api${path}`, {
    headers: { Accept: 'application/json', ...(options.headers || {}) },
    ...options,
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) {
    const message = body?.message || `Request failed (${res.status})`
    throw new Error(message)
  }
  return body
}

const api = {
  base: BASE,
  get: (path) => request(path),
  post: (path, data) => request(path, { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } }),
  patch: (path, data) => request(path, { method: 'PATCH', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } }),
  delete: (path) => request(path, { method: 'DELETE' }),
}

export default api
