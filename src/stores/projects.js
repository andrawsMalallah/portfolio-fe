import { defineStore } from 'pinia'
import { projectsService } from '@/services/projects.service'

export const useProjectsStore = defineStore('projects', {
  state: () => ({
    projects: [],
    currentProject: null,
    loading: false,
    error: null,
  }),

  actions: {
    async fetchPublicProjects(params = {}) {
      this.loading = true
      this.error = null

      try {
        this.projects = await projectsService.getPublicList(params)
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to load projects.'
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchPublicProject(slug) {
      this.loading = true
      this.error = null

      try {
        this.currentProject = await projectsService.getPublicBySlug(slug)
        return this.currentProject
      } catch (error) {
        this.error = error.response?.data?.message || 'Project not found.'
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchAdminProjects() {
      this.loading = true
      this.error = null

      try {
        this.projects = await projectsService.getAdminList()
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to load projects.'
        throw error
      } finally {
        this.loading = false
      }
    },
  },
})
