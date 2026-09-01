import api from './api'

export const projectsService = {
  async getPublicList(params = {}) {
    const { data } = await api.get('/projects', { params })
    return data.data ?? data
  },

  async getPublicBySlug(slug) {
    const { data } = await api.get(`/projects/${slug}`)
    return data.data ?? data
  },

  async getAdminList() {
    const { data } = await api.get('/admin/projects')
    return data.data ?? data
  },

  async getAdminById(id) {
    const { data } = await api.get(`/admin/projects/${id}`)
    return data.data ?? data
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

  async addImage(projectId, payload) {
    const { data } = await api.post(`/admin/projects/${projectId}/images`, payload)
    return data.data ?? data
  },

  async removeImage(projectId, imageId) {
    const { data } = await api.delete(`/admin/projects/${projectId}/images/${imageId}`)
    return data
  },
}
