import api from './api'

export const messagesService = {
  async submitContact(payload) {
    const { data } = await api.post('/contact', payload)
    return data.data ?? data
  },

  async getAdminList() {
    const { data } = await api.get('/admin/messages')
    return data.data ?? data
  },

  async markRead(id, isRead = true) {
    const { data } = await api.patch(`/admin/messages/${id}`, { is_read: isRead })
    return data.data ?? data
  },
}
