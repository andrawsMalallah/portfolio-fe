<template>
  <RouterView />
</template>

<script setup>
import { onMounted, watch } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { applySiteBranding } from '@/utils/branding'

const settingsStore = useSettingsStore()

onMounted(async () => {
  try {
    await settingsStore.fetchPublicSettings()
  } catch {
    applySiteBranding('')
  }
})

watch(
  () => settingsStore.siteTitle,
  (siteTitle) => {
    applySiteBranding(siteTitle)
  },
  { immediate: true },
)
</script>
