<template>
  <nav v-if="hasLinks" class="social-links" aria-label="Social links">
    <a
      v-if="links.github"
      :href="links.github"
      class="social-links__link"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub
    </a>
    <a
      v-if="links.linkedin"
      :href="links.linkedin"
      class="social-links__link"
      target="_blank"
      rel="noopener noreferrer"
    >
      LinkedIn
    </a>
    <a
      v-if="links.twitter"
      :href="links.twitter"
      class="social-links__link"
      target="_blank"
      rel="noopener noreferrer"
    >
      Twitter
    </a>
  </nav>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  links: {
    type: Object,
    default: () => ({}),
  },
})

const hasLinks = computed(() =>
  props.links.github || props.links.linkedin || props.links.twitter
)
</script>
