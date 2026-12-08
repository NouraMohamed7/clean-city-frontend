// Thin fetch wrapper around the Laravel API.
// Set VITE_API_URL at build time to point at another backend.
const BASE = (import.meta.env.VITE_API_URL || 'https://cleancity-api-nn5u.onrender.com').replace(/\/+$/, '')
const TOKEN_KEY = 'cleancity.token'

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {
    // storage can be blocked (private mode); the app still works signed out
  }
}

function messageFrom(body, status) {
  if (body?.errors && typeof body.errors === 'object') {
    const first = Object.values(body.errors)[0]
    if (Array.isArray(first) && first.length) return first[0]
  }
  return body?.message || `Request failed (${status})`
}

async function request(path, { method = 'GET', body, form } = {}) {
  const headers = { Accept: 'application/json' }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  let payload
  if (form) {
    payload = form
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  const res = await fetch(`${BASE}/api${path}`, { method, headers, body: payload })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const error = new Error(messageFrom(data, res.status))
    error.status = res.status
    error.errors = data?.errors || null
    throw error
  }
  return data
}

const api = {
  base: BASE,
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body }),
  postForm: (path, form) => request(path, { method: 'POST', form }),
  patch: (path, body) => request(path, { method: 'PATCH', body }),
  delete: (path) => request(path, { method: 'DELETE' }),
}

export default api
