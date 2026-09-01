<template>
  <section class="page-section">
    <div class="page-container">
      <p v-if="loading" class="loading-text">Loading…</p>
      <p v-else-if="error" class="error-text">{{ error }}</p>

      <article v-else>
        <h1>{{ page?.title || 'Contact' }}</h1>

        <div v-if="page?.content" class="contact-page__info">
          <p v-if="page.content.display_email">
            <strong>Email:</strong> {{ page.content.display_email }}
          </p>
          <p v-if="page.content.display_phone">
            <strong>Phone:</strong> {{ page.content.display_phone }}
          </p>
        </div>

        <ContactForm v-if="page?.content?.form_enabled !== false" />
      </article>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { pagesService } from '@/services/pages.service'
import ContactForm from '@/components/public/ContactForm.vue'

const page = ref(null)
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    page.value = await pagesService.getPublicBySlug('contact')
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load contact page.'
  } finally {
    loading.value = false
  }
})
</script>
