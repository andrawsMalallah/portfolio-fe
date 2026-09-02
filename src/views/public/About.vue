<template>
  <section class="page-section">
    <div class="page-container">
      <p v-if="loading" class="loading-text">Loading</p>
      <p v-else-if="error" class="error-text">{{ error }}</p>

      <article v-else ref="pageRef">
        <header class="page-header">
          <p class="page-header__eyebrow" data-animate>About</p>
          <h1 class="page-header__title" data-animate>{{ page?.title || 'About' }}</h1>
        </header>

        <div v-if="page?.content?.body" class="about-page__body page-content hud-frame hud-frame--static" data-animate>
          <p v-for="(paragraph, index) in page.content.body.split('\n\n')" :key="index">
            {{ paragraph }}
          </p>
        </div>

        <div
          v-if="page?.content?.show_social_links !== false"
          class="about-page__social"
          data-animate
        >
          <div class="section-label">
            <span class="section-label__code">LINK</span>
            <span>Connect</span>
          </div>
          <SocialLinks :links="settingsStore.socialLinks" />
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { nextTick, onMounted, ref } from 'vue'
import { pagesService } from '@/services/pages.service'
import { useSettingsStore } from '@/stores/settings'
import { animatePageHeader } from '@/composables/useAnimations'
import SocialLinks from '@/components/public/SocialLinks.vue'

const settingsStore = useSettingsStore()
const page = ref(null)
const loading = ref(true)
const error = ref('')
const pageRef = ref(null)

onMounted(async () => {
  try {
    page.value = await pagesService.getPublicBySlug('about')
  } catch (err) {
    error.value = err.response?.status === 404
      ? 'This page is not available.'
      : err.response?.data?.message || 'Failed to load about page.'
  } finally {
    loading.value = false
    await nextTick()
    const elements = pageRef.value?.querySelectorAll('[data-animate]')
    if (elements) {
      animatePageHeader(elements)
    }
  }
})
</script>
