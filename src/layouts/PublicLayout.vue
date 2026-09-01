<template>
  <div class="public-layout">
    <header class="public-nav">
      <div class="public-nav__inner">
        <RouterLink to="/" class="public-nav__brand">
          <div class="public-nav__logo" aria-hidden="true">Logo</div>
          <span class="public-nav__title">Andraws Malallah</span>
        </RouterLink>
        <nav class="public-nav__links">
          <RouterLink to="/" class="public-nav__link">Home</RouterLink>
          <RouterLink to="/about" class="public-nav__link">About</RouterLink>
          <RouterLink to="/contact" class="public-nav__link">Contact</RouterLink>
        </nav>
      </div>
    </header>
    <main class="public-main">
      <RouterView />
    </main>
    <footer class="public-footer">
      <p>&copy; {{ currentYear }} Andraws Malallah</p>
    </footer>
  </div>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>
