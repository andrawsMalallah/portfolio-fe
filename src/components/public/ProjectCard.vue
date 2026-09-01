<template>
  <article class="project-card">
    <RouterLink :to="`/projects/${project.slug}`" class="project-card__link">
      <div class="project-card__image">
        <img
          v-if="project.thumbnail_url"
          :src="project.thumbnail_url"
          :alt="project.name"
        />
        <div v-else class="project-card__placeholder">No image</div>
      </div>
      <div class="project-card__body">
        <div class="project-card__meta">
          <h3 class="project-card__name">{{ project.name }}</h3>
          <span :class="['status-badge', `status-badge--${project.status}`]">
            {{ project.status.replace('_', ' ') }}
          </span>
        </div>
        <p v-if="project.tagline" class="project-card__tagline">{{ project.tagline }}</p>
        <div v-if="project.tech_stack?.length" class="project-card__tech">
          <span v-for="tech in project.tech_stack" :key="tech" class="tech-tag">{{ tech }}</span>
        </div>
      </div>
    </RouterLink>
  </article>
</template>

<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
})
</script>
