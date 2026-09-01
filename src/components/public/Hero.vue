<template>
  <section class="hero">
    <div class="hero__inner">
      <p class="hero__eyebrow">Portfolio</p>
      <h1 class="hero__headline">{{ headline }}</h1>
      <p v-if="subtext" class="hero__subtext">{{ subtext }}</p>
    </div>
  </section>
</template>

<script setup>
defineProps({
  headline: {
    type: String,
    default: 'Andraws Malallah',
  },
  subtext: {
    type: String,
    default: '',
  },
})
</script>
