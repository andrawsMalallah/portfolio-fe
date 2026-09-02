<template>
  <section class="page-section">
    <div class="page-container">
      <p v-if="loading" class="loading-text">Loading project</p>
      <p v-else-if="error" class="error-text">{{ error }}</p>

      <article v-else-if="project" ref="pageRef">
        <div v-if="project.cover_image_url" class="project-detail__cover" data-animate>
          <img :src="project.cover_image_url" :alt="project.name" />
        </div>

        <header class="project-detail__header page-header">
          <p class="page-header__eyebrow" data-animate>Project</p>
          <div class="project-card__meta" data-animate>
            <h1 class="page-header__title">{{ project.name }}</h1>
            <span :class="['status-badge', `status-badge--${project.status}`]">
              {{ project.status.replace('_', ' ') }}
            </span>
          </div>
          <p v-if="project.tagline" class="project-card__tagline" data-animate>{{ project.tagline }}</p>
          <div v-if="project.tech_stack?.length" class="project-card__tech" data-animate>
            <span v-for="tech in project.tech_stack" :key="tech" class="tech-tag">{{ tech }}</span>
          </div>
        </header>

        <p v-if="project.description" class="project-detail__description" data-animate>
          {{ project.description }}
        </p>

        <div v-if="project.full_description" class="page-content hud-frame hud-frame--static" data-animate>
          <p v-for="(paragraph, index) in project.full_description.split('\n\n')" :key="index">
            {{ paragraph }}
          </p>
        </div>

        <div v-if="project.live_url || project.repo_url" class="project-detail__links" data-animate>
          <a
            v-if="project.live_url"
            :href="project.live_url"
            class="btn btn--primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live demo
          </a>
          <a
            v-if="project.repo_url"
            :href="project.repo_url"
            class="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Repository
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProjectsStore } from '@/stores/projects'
import { animatePageHeader } from '@/composables/useAnimations'

const route = useRoute()
const projectsStore = useProjectsStore()

const project = ref(null)
const loading = ref(true)
const error = ref('')
const pageRef = ref(null)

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
    await nextTick()
    const elements = pageRef.value?.querySelectorAll('[data-animate]')
    if (elements) {
      animatePageHeader(elements)
    }
  }
}

onMounted(loadProject)
watch(() => route.params.slug, loadProject)
</script>
