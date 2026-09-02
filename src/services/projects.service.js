import api from './api'

function parsePaginatedResponse(data) {
  return {
    items: data.data ?? [],
    meta: data.meta ?? null,
  }
}

export const projectsService = {
  async getPublicList(params = {}) {
    const { data } = await api.get('/projects', { params })
    return data.data ?? data
  },

  async getPublicBySlug(slug) {
    const { data } = await api.get(`/projects/${slug}`)
    return data.data ?? data
  },

  async getAdminList(page = 1) {
    const { data } = await api.get('/admin/projects', { params: { page } })
    return parsePaginatedResponse(data)
  },

  async create(payload) {
    const { data } = await api.post('/admin/projects', payload)
    return data.data ?? data
  },

  async update(id, payload) {
    const { data } = await api.put(`/admin/projects/${id}`, payload)
    return data.data ?? data
  },

  async remove(id) {
    const { data } = await api.delete(`/admin/projects/${id}`)
    return data
  },
}
