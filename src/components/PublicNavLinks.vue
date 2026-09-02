<template>
  <nav :id="navId" :class="navClass" aria-label="Main navigation">
    <RouterLink
      v-for="item in visibleLinks"
      :key="item.to"
      :to="item.to"
      :class="linkClass"
      @click="onNavigate"
    >
      {{ item.label }}
    </RouterLink>
  </nav>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  publishedSlugs: {
    type: Array,
    default: () => [],
  },
  navClass: {
    type: [String, Array, Object],
    default: 'public-nav__links',
  },
  navId: {
    type: String,
    default: undefined,
  },
  variant: {
    type: String,
    default: 'inline',
    validator: (value) => ['inline', 'drawer'].includes(value),
  },
})

const emit = defineEmits(['navigate'])

const linkClass = computed(() => {
  return props.variant === 'drawer' ? 'dashboard-nav__link' : 'public-nav__link'
})

const visibleLinks = computed(() => {
  const links = [{ to: '/', label: 'Home' }]

  if (props.publishedSlugs.includes('about')) {
    links.push({ to: '/about', label: 'About' })
  }

  if (props.publishedSlugs.includes('contact')) {
    links.push({ to: '/contact', label: 'Contact' })
  }

  return links
})

function onNavigate() {
  emit('navigate')
}

</script>
