<template>
  <section class="page-section">
    <div class="page-container">
      <p v-if="loading" class="loading-text">Loading…</p>
      <p v-else-if="error" class="error-text">{{ error }}</p>

      <article v-else>
        <h1>{{ page?.title || 'About' }}</h1>
        <div v-if="page?.content?.body" class="about-page__body page-content">
          <p v-for="(paragraph, index) in page.content.body.split('\n\n')" :key="index">
            {{ paragraph }}
          </p>
        </div>
        <SocialLinks
          v-if="page?.content?.show_social_links !== false"
          :links="settingsStore.socialLinks"
        />
      </article>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { pagesService } from '@/services/pages.service'
import { useSettingsStore } from '@/stores/settings'
import SocialLinks from '@/components/public/SocialLinks.vue'

const settingsStore = useSettingsStore()
const page = ref(null)
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    await settingsStore.fetchPublicSettings()
    page.value = await pagesService.getPublicBySlug('about')
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load about page.'
  } finally {
    loading.value = false
  }
})
</script>
