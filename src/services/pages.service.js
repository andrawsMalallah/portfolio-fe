import api from './api'

export const pagesService = {
  async getPublicBySlug(slug) {
    const { data } = await api.get(`/pages/${slug}`)
    return data.data ?? data
  },

  async getAdminList() {
    const { data } = await api.get('/admin/pages')
    return data.data ?? data
  },

  async getAdminById(id) {
    const { data } = await api.get(`/admin/pages/${id}`)
    return data.data ?? data
  },

  async create(payload) {
    const { data } = await api.post('/admin/pages', payload)
    return data.data ?? data
  },

  async update(id, payload) {
    const { data } = await api.put(`/admin/pages/${id}`, payload)
    return data.data ?? data
  },

  async remove(id) {
    const { data } = await api.delete(`/admin/pages/${id}`)
    return data
  },
}
