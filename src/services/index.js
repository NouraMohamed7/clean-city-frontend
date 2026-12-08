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

export const reportService = {
  list: async (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null)).toString()
    return list(await api.get(`/reports${qs ? `?${qs}` : ''}`))
  },
  get: async (id) => one(await api.get(`/reports/${id}/public`)),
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
