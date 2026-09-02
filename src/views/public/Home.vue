<template>
  <div>
    <Hero :headline="heroHeadline" :subtext="bioText" />

    <section class="projects-section" ref="projectsSection">
      <div class="projects-section__header">
        <div class="section-label">
          <span class="section-label__code">SYS.01</span>
          <span>Selected work</span>
        </div>
        <h2 class="projects-section__title">Projects</h2>
      </div>

      <p v-if="projectsStore.loading" class="loading-text">Loading projects</p>
      <p v-else-if="projectsStore.error" class="error-text">{{ projectsStore.error }}</p>
      <p v-else-if="!projectsStore.projects.length" class="empty-text">No projects yet.</p>

      <div v-else class="projects-grid">
        <ProjectCard
          v-for="(project, index) in projectsStore.projects"
          :key="project.id"
          :project="project"
          :index="index"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useProjectsStore } from '@/stores/projects'
import { useSettingsStore } from '@/stores/settings'
import { animateScrollReveal } from '@/composables/useAnimations'
import Hero from '@/components/public/Hero.vue'
import ProjectCard from '@/components/public/ProjectCard.vue'

const projectsStore = useProjectsStore()
const settingsStore = useSettingsStore()
const projectsSection = ref(null)
let cleanupScrollReveal = () => {}

const heroHeadline = computed(() => settingsStore.heroHeadline)
const bioText = computed(() => settingsStore.bioText)

onMounted(async () => {
  try {
    await projectsStore.fetchPublicProjects({ featured: true })

    await nextTick()
    cleanupScrollReveal = animateScrollReveal('.project-card', projectsSection.value)
  } catch {
    // Errors are surfaced via store state.
  }
})

onUnmounted(() => {
  cleanupScrollReveal()
})
</script>
