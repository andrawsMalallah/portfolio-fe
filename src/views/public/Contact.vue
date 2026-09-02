<template>
  <section class="page-section">
    <div class="page-container">
      <p v-if="loading" class="loading-text">Loading</p>
      <p v-else-if="error" class="error-text">{{ error }}</p>

      <article v-else ref="pageRef">
        <header class="page-header">
          <p class="page-header__eyebrow" data-animate>Contact</p>
          <h1 class="page-header__title" data-animate>{{ page?.title || 'Contact' }}</h1>
        </header>

        <div class="contact-page__layout">
          <div
            v-if="page?.content"
            class="contact-page__info hud-frame hud-frame--static"
            data-animate
          >
            <p v-if="page.content.display_email">
              <strong>Email</strong>
              {{ page.content.display_email }}
            </p>
            <p v-if="page.content.display_phone">
              <strong>Phone</strong>
              {{ page.content.display_phone }}
            </p>
          </div>

          <div
            v-if="page?.content?.form_enabled !== false"
            class="contact-page__form-panel hud-frame hud-frame--static"
            data-animate
          >
            <div class="section-label">
              <span class="section-label__code">MSG</span>
              <span>Send a message</span>
            </div>
            <ContactForm />
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { nextTick, onMounted, ref } from 'vue'
import { pagesService } from '@/services/pages.service'
import { animatePageHeader } from '@/composables/useAnimations'
import ContactForm from '@/components/public/ContactForm.vue'

const page = ref(null)
const loading = ref(true)
const error = ref('')
const pageRef = ref(null)

onMounted(async () => {
  try {
    page.value = await pagesService.getPublicBySlug('contact')
  } catch (err) {
    error.value = err.response?.status === 404
      ? 'This page is not available.'
      : err.response?.data?.message || 'Failed to load contact page.'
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
