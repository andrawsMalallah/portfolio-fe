<template>
  <div class="dashboard-layout">
    <aside class="dashboard-sidebar">
      <div class="dashboard-sidebar__brand">Dashboard</div>
      <nav class="dashboard-nav">
        <RouterLink to="/dashboard" class="dashboard-nav__link">Overview</RouterLink>
        <RouterLink to="/dashboard/projects" class="dashboard-nav__link">Projects</RouterLink>
        <RouterLink to="/dashboard/pages" class="dashboard-nav__link">Pages</RouterLink>
        <RouterLink to="/dashboard/messages" class="dashboard-nav__link">Messages</RouterLink>
        <RouterLink to="/dashboard/settings" class="dashboard-nav__link">Settings</RouterLink>
      </nav>
      <button type="button" class="btn btn--small dashboard-sidebar__logout" @click="handleLogout">
        Logout
      </button>
    </aside>
    <main class="dashboard-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

async function handleLogout() {
  await authStore.logout()
  router.push({ name: 'dashboard-login' })
}
</script>
