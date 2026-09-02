<template>
  <div class="dashboard-layout">
    <div class="ambient-layer ambient-grid" aria-hidden="true"></div>
    <div class="ambient-layer ambient-scanlines" aria-hidden="true"></div>

    <Teleport to="body">
      <div
        class="dashboard-nav-mobile"
        :class="{ 'dashboard-nav-mobile--open': menuOpen }"
        :inert="!menuOpen"
      >
        <button
          type="button"
          class="dashboard-nav-mobile__overlay"
          aria-label="Close navigation menu"
          tabindex="-1"
          @click="closeMenu"
        ></button>
        <aside class="dashboard-nav-mobile__drawer" aria-label="Dashboard navigation">
          <DashboardNavLinks
            nav-id="primary-navigation"
            class="dashboard-nav-mobile__links"
            @navigate="closeMenu"
          />
      <button
        type="button"
        class="btn btn--small btn--full dashboard-nav-mobile__logout"
        @click="handleLogout"
      >
            Logout
          </button>
        </aside>
      </div>
    </Teleport>

    <aside class="dashboard-sidebar dashboard-sidebar--desktop">
      <div class="dashboard-sidebar__brand">
        Dashboard
        <span>Control panel</span>
      </div>
      <DashboardNavLinks @navigate="closeMenu" />
      <button type="button" class="btn btn--small btn--full dashboard-sidebar__logout" @click="handleLogout">
        Logout
      </button>
    </aside>

    <div class="dashboard-shell">
      <header class="dashboard-topbar" :class="{ 'dashboard-topbar--open': menuOpen }">
        <NavToggle :open="menuOpen" @toggle="toggleMenu" />
        <span class="dashboard-topbar__title">Dashboard</span>
      </header>

      <main class="dashboard-main">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import NavToggle from '@/components/NavToggle.vue'
import DashboardNavLinks from '@/components/DashboardNavLinks.vue'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const menuOpen = ref(false)

useBodyScrollLock(menuOpen)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

watch(
  () => route.path,
  () => {
    closeMenu()
  },
)

async function handleLogout() {
  closeMenu()
  await authStore.logout()
  router.push({ name: 'dashboard-login' })
}
</script>
