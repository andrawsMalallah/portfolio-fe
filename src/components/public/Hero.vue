<template>
  <section class="hero" ref="heroRef">
    <div class="hero__inner">
      <div class="hero__content">
        <p class="hero__eyebrow" data-animate>Portfolio / Interface</p>
        <h1 v-if="headline" class="hero__headline" data-animate>{{ headline }}</h1>
        <p v-if="subtext" class="hero__subtext" data-animate>{{ subtext }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { DEFAULT_SITE_TITLE } from '@/utils/branding'
import { animateHero } from '@/composables/useAnimations'

defineProps({
  headline: {
    type: String,
    default: DEFAULT_SITE_TITLE,
  },
  subtext: {
    type: String,
    default: '',
  },
})

const heroRef = ref(null)

onMounted(() => {
  const elements = heroRef.value?.querySelectorAll('[data-animate]')
  if (elements) {
    animateHero(elements)
  }
})
</script>
