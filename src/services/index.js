import api from './api'

// Laravel answers either { data: [...] } or { data: { data: [...], meta } } for paginated lists.
function list(payload) {
  const d = payload?.data
  if (Array.isArray(d)) return { items: d, meta: payload.meta || null }
  if (Array.isArray(d?.data)) return { items: d.data, meta: d.meta || d }
  return { items: [], meta: null }
}

function one(payload) {
  return payload?.data ?? null
}

export const authService = {
  register: async (payload) => one(await api.post('/auth/register', payload)),
  login: async (email, password) => one(await api.post('/auth/login', { email, password })),
  logout: async () => api.post('/auth/logout'),
  me: async () => one(await api.get('/auth/me')),
}

export const reportService = {
  list: async (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null)).toString()
    return list(await api.get(`/reports${qs ? `?${qs}` : ''}`))
  },
  // The public view: never carries the reporter's details.
  get: async (id) => one(await api.get(`/reports/${id}/public`)),
  create: async (form) => one(await api.postForm('/reports', form)),
  mine: async (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null)).toString()
    return list(await api.get(`/my-reports${qs ? `?${qs}` : ''}`))
  },
}

export const companyService = {
  list: async () => list(await api.get('/companies')),
}

export const cityService = {
  list: async () => list(await api.get('/cities')),
}

export const categoryService = {
  list: async () => list(await api.get('/categories')),
}

export const leaderboardService = {
  get: async () => one(await api.get('/leaderboard')),
}
