import { defineStore } from 'pinia'
import { authService } from '@/services/auth.service'

const TOKEN_KEY = 'auth_token'
const USER_KEY = 'auth_user'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || null,
    user: JSON.parse(localStorage.getItem(USER_KEY) || 'null'),
    loading: false,
    error: null,
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },

  actions: {
    async login(email, password) {
      this.loading = true
      this.error = null

      try {
        const response = await authService.login(email, password)
        this.token = response.token
        this.user = response.user
        localStorage.setItem(TOKEN_KEY, response.token)
        localStorage.setItem(USER_KEY, JSON.stringify(response.user))
        return response
      } catch (error) {
        this.error = error.response?.data?.message
          || error.response?.data?.errors?.email?.[0]
          || 'Login failed.'
        throw error
      } finally {
        this.loading = false
      }
    },

    async logout() {
      try {
        if (this.token) {
          await authService.logout()
        }
      } catch {
        // Ignore logout API errors — clear client state anyway
      } finally {
        this.clearAuth()
      }
    },

    async updateProfile(payload) {
      this.loading = true
      this.error = null

      try {
        const user = await authService.updateProfile(payload)
        this.user = user
        localStorage.setItem(USER_KEY, JSON.stringify(user))
        return user
      } catch (error) {
        this.error = error.response?.data?.message
          || Object.values(error.response?.data?.errors || {})?.flat()?.[0]
          || 'Profile update failed.'
        throw error
      } finally {
        this.loading = false
      }
    },

    clearAuth() {
      this.token = null
      this.user = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    },
  },
})
