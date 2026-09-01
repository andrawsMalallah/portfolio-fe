<template>
  <section class="page-section">
    <div class="page-container">
      <p v-if="loading" class="loading-text">Loading…</p>
      <p v-else-if="error" class="error-text">{{ error }}</p>

      <article v-else-if="page">
        <h1>{{ page.title }}</h1>
        <div v-if="page.content?.body" class="page-content">
          <p v-for="(paragraph, index) in page.content.body.split('\n\n')" :key="index">
            {{ paragraph }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { pagesService } from '@/services/pages.service'

const route = useRoute()
const page = ref(null)
const loading = ref(true)
const error = ref('')

async function loadPage() {
  loading.value = true
  error.value = ''

  try {
    page.value = await pagesService.getPublicBySlug(route.params.slug)
  } catch (err) {
    error.value = err.response?.data?.message || 'Page not found.'
    page.value = null
  } finally {
    loading.value = false
  }
}

onMounted(loadPage)
watch(() => route.params.slug, loadPage)
</script>
