<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Overview</h1>
      <p class="dashboard-header__subtitle">Welcome back, {{ authStore.user?.name || 'Admin' }}</p>
    </header>

    <div class="dashboard-stats">
      <div class="dashboard-stat">
        <div class="dashboard-stat__value">{{ stats.projects }}</div>
        <div class="dashboard-stat__label">Projects</div>
      </div>
      <div class="dashboard-stat">
        <div class="dashboard-stat__value">{{ stats.pages }}</div>
        <div class="dashboard-stat__label">Pages</div>
      </div>
      <div class="dashboard-stat">
        <div class="dashboard-stat__value">{{ stats.messages }}</div>
        <div class="dashboard-stat__label">Messages</div>
      </div>
      <div class="dashboard-stat">
        <div class="dashboard-stat__value">{{ stats.unread }}</div>
        <div class="dashboard-stat__label">Unread</div>
      </div>
    </div>

    <p class="empty-text">Dashboard overview — full design pass coming later.</p>
  </div>
</template>

<script setup>
import { onMounted, reactive } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { projectsService } from '@/services/projects.service'
import { pagesService } from '@/services/pages.service'
import { messagesService } from '@/services/messages.service'

const authStore = useAuthStore()

const stats = reactive({
  projects: 0,
  pages: 0,
  messages: 0,
  unread: 0,
})

onMounted(async () => {
  try {
    const [projects, pages, messages] = await Promise.all([
      projectsService.getAdminList(),
      pagesService.getAdminList(),
      messagesService.getAdminList(),
    ])
    stats.projects = projects.length
    stats.pages = pages.length
    stats.messages = messages.length
    stats.unread = messages.filter((m) => !m.is_read).length
  } catch {
    // Stats remain at 0 on error
  }
})
</script>
