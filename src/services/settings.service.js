import api from './api'

export const settingsService = {
  async getPublic() {
    const { data } = await api.get('/site-settings')
    return data.data ?? data
  },

  async getAdminList() {
    const { data } = await api.get('/admin/site-settings')
    return data.data ?? data
  },

  async create(payload) {
    const { data } = await api.post('/admin/site-settings', payload)
    return data.data ?? data
  },

  async update(id, payload) {
    const { data } = await api.put(`/admin/site-settings/${id}`, payload)
    return data.data ?? data
  },

  async remove(id) {
    const { data } = await api.delete(`/admin/site-settings/${id}`)
    return data
  },

  async uploadImage(file) {
    const formData = new FormData()
    formData.append('image', file)
    const { data } = await api.post('/admin/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },
}
