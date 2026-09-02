import { defineStore } from 'pinia'
import { settingsService } from '@/services/settings.service'

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    settings: {},
    loading: false,
    error: null,
  }),

  getters: {
    siteTitle: (state) => state.settings.site_title || '',
    heroHeadline: (state) => state.settings.hero_headline || '',
    bioText: (state) => state.settings.bio_text || '',
    footerCopyright: (state) => state.settings.footer_copyright || '',
    socialLinks: (state) => ({
      github: state.settings.social_github || '',
      linkedin: state.settings.social_linkedin || '',
      twitter: state.settings.social_twitter || '',
    }),
  },

  actions: {
    async fetchPublicSettings({ force = false } = {}) {
      if (!force && Object.keys(this.settings).length > 0) {
        return this.settings
      }

      if (this.loading) {
        return this.settings
      }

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
  },
})
