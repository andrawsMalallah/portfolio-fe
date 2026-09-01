<template>
  <div>
    <Hero :headline="heroHeadline" :subtext="bioText" />

    <section class="projects-section">
      <div class="projects-section__header">
        <h2 class="projects-section__title">Projects</h2>
      </div>

      <p v-if="projectsStore.loading" class="loading-text">Loading projects…</p>
      <p v-else-if="projectsStore.error" class="error-text">{{ projectsStore.error }}</p>
      <p v-else-if="!projectsStore.projects.length" class="empty-text">No projects yet.</p>

      <div v-else class="projects-grid">
        <ProjectCard
          v-for="project in projectsStore.projects"
          :key="project.id"
          :project="project"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useProjectsStore } from '@/stores/projects'
import { useSettingsStore } from '@/stores/settings'
import Hero from '@/components/public/Hero.vue'
import ProjectCard from '@/components/public/ProjectCard.vue'

const projectsStore = useProjectsStore()
const settingsStore = useSettingsStore()

const heroHeadline = computed(() => settingsStore.heroHeadline)
const bioText = computed(() => settingsStore.bioText)

onMounted(async () => {
  await Promise.all([
    projectsStore.fetchPublicProjects(),
    settingsStore.fetchPublicSettings(),
  ])
})
</script>
