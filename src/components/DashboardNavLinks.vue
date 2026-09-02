<template>
  <nav
    :id="navId"
    class="dashboard-nav"
    :class="navClass"
    aria-label="Dashboard navigation"
  >
    <RouterLink to="/dashboard" class="dashboard-nav__link" @click="onNavigate">Overview</RouterLink>
    <RouterLink to="/dashboard/projects" class="dashboard-nav__link" @click="onNavigate">Projects</RouterLink>
    <RouterLink to="/dashboard/pages" class="dashboard-nav__link" @click="onNavigate">Pages</RouterLink>
    <RouterLink to="/dashboard/messages" class="dashboard-nav__link" @click="onNavigate">Messages</RouterLink>
    <RouterLink to="/dashboard/settings" class="dashboard-nav__link" @click="onNavigate">Settings</RouterLink>
    <RouterLink to="/dashboard/profile" class="dashboard-nav__link" @click="onNavigate">Profile</RouterLink>
  </nav>
</template>

<script setup>
defineProps({
  navId: {
    type: String,
    default: undefined,
  },
  navClass: {
    type: [String, Array, Object],
    default: undefined,
  },
})

const emit = defineEmits(['navigate'])

function onNavigate() {
  emit('navigate')
}
</script>
