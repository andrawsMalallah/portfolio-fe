import { defineStore } from 'pinia'
import { settingsService } from '@/services/settings.service'

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    settings: {},
    adminSettings: [],
    loading: false,
    error: null,
  }),

  getters: {
    heroHeadline: (state) => state.settings.hero_headline || 'Andraws Malallah',
    bioText: (state) => state.settings.bio_text || '',
    socialLinks: (state) => ({
      github: state.settings.social_github || '',
      linkedin: state.settings.social_linkedin || '',
      twitter: state.settings.social_twitter || '',
    }),
  },

  actions: {
    async fetchPublicSettings() {
      this.loading = true
      this.error = null

      try {
        this.settings = await settingsService.getPublic()
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to load site settings.'
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchAdminSettings() {
      this.loading = true
      this.error = null

      try {
        this.adminSettings = await settingsService.getAdminList()
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to load settings.'
        throw error
      } finally {
        this.loading = false
      }
    },
  },
})
