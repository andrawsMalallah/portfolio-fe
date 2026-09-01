import api from './api'

export const authService = {
  async login(email, password) {
    const { data } = await api.post('/admin/login', { email, password })
    return data
  },

  async logout() {
    const { data } = await api.post('/admin/logout')
    return data
  },

  async updateProfile(payload) {
    const { data } = await api.put('/admin/profile', payload)
    return data.data ?? data
  },
}
