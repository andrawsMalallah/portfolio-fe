<template>
  <section class="page-section">
    <div class="page-container">
      <p v-if="loading" class="loading-text">Loading project…</p>
      <p v-else-if="error" class="error-text">{{ error }}</p>

      <article v-else-if="project">
        <div v-if="project.cover_image_url" class="project-detail__cover">
          <img :src="project.cover_image_url" :alt="project.name" />
        </div>

        <header class="project-detail__header">
          <div class="project-card__meta">
            <h1>{{ project.name }}</h1>
            <span :class="['status-badge', `status-badge--${project.status}`]">
              {{ project.status.replace('_', ' ') }}
            </span>
          </div>
          <p v-if="project.tagline" class="project-card__tagline">{{ project.tagline }}</p>
          <div v-if="project.tech_stack?.length" class="project-card__tech">
            <span v-for="tech in project.tech_stack" :key="tech" class="tech-tag">{{ tech }}</span>
          </div>
        </header>

        <p v-if="project.description">{{ project.description }}</p>
        <div v-if="project.full_description" class="page-content">
          <p v-for="(paragraph, index) in project.full_description.split('\n\n')" :key="index">
            {{ paragraph }}
          </p>
        </div>

        <div v-if="project.live_url || project.repo_url" class="project-detail__links">
          <a v-if="project.live_url" :href="project.live_url" class="btn btn--primary" target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
          <a v-if="project.repo_url" :href="project.repo_url" class="btn" target="_blank" rel="noopener noreferrer">
            Repository
          </a>
        </div>

        <div v-if="project.images?.length" class="project-detail__gallery">
          <figure v-for="image in project.images" :key="image.id" class="project-detail__gallery-item">
            <img :src="image.image_url" :alt="image.caption || project.name" />
            <figcaption v-if="image.caption" class="project-detail__gallery-caption">
              {{ image.caption }}
            </figcaption>
          </figure>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProjectsStore } from '@/stores/projects'

const route = useRoute()
const projectsStore = useProjectsStore()

const project = ref(null)
const loading = ref(true)
const error = ref('')

async function loadProject() {
  loading.value = true
  error.value = ''

  try {
    project.value = await projectsStore.fetchPublicProject(route.params.slug)
  } catch {
    error.value = projectsStore.error || 'Project not found.'
    project.value = null
  } finally {
    loading.value = false
  }
}

onMounted(loadProject)
watch(() => route.params.slug, loadProject)
</script>
