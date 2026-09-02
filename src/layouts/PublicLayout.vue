<template>
  <div class="public-layout">
    <div class="ambient-layer ambient-grid" aria-hidden="true"></div>
    <div class="ambient-layer ambient-scanlines" aria-hidden="true"></div>
    <div class="ambient-layer ambient-glow" aria-hidden="true"></div>

    <div class="public-layout__content">
      <header class="public-nav" :class="{ 'public-nav--open': menuOpen }">
        <div class="public-nav__inner">
          <RouterLink to="/" class="public-nav__brand" @click="closeMenu">
            <div class="public-nav__logo" aria-hidden="true">{{ logoLetter }}</div>
            <span class="public-nav__title public-nav__title--full">{{ siteTitle }}</span>
            <span class="public-nav__title public-nav__title--short">{{ siteFirstName }}</span>
          </RouterLink>

          <NavToggle :open="menuOpen" @toggle="toggleMenu" />

          <PublicNavLinks
            nav-id="primary-navigation"
            class="public-nav__links public-nav__links--desktop"
            :published-slugs="publishedSlugs"
          />
        </div>
      </header>

      <main class="public-main">
        <RouterView />
      </main>
      <footer class="public-footer">
        <p>{{ footerText }}</p>
      </footer>
    </div>

    <Teleport to="body">
      <div
        class="public-nav-mobile"
        :class="{ 'public-nav-mobile--open': menuOpen }"
        :inert="!menuOpen"
      >
        <button
          type="button"
          class="public-nav-mobile__overlay"
          aria-label="Close navigation menu"
          tabindex="-1"
          @click="closeMenu"
        ></button>
        <aside class="public-nav-mobile__drawer" aria-label="Mobile navigation">
          <PublicNavLinks
            nav-id="primary-navigation"
            variant="drawer"
            class="dashboard-nav public-nav-mobile__links"
            :published-slugs="publishedSlugs"
            @navigate="closeMenu"
          />
        </aside>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { pagesService } from '@/services/pages.service'
import { useSettingsStore } from '@/stores/settings'
import { firstNameFromTitle, logoLetterFromTitle, resolveSiteTitle } from '@/utils/branding'
import NavToggle from '@/components/NavToggle.vue'
import PublicNavLinks from '@/components/PublicNavLinks.vue'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'

const route = useRoute()
const currentYear = new Date().getFullYear()
const publishedSlugs = ref([])
const menuOpen = ref(false)
const settingsStore = useSettingsStore()

useBodyScrollLock(menuOpen)

const siteTitle = computed(() => resolveSiteTitle(settingsStore.siteTitle))
const siteFirstName = computed(() => firstNameFromTitle(siteTitle.value))
const logoLetter = computed(() => logoLetterFromTitle(siteTitle.value))

const footerText = computed(() => {
  return settingsStore.footerCopyright || `© ${currentYear} ${siteTitle.value}`
})

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

watch(
  () => route.path,
  () => {
    closeMenu()
  },
)

onMounted(async () => {
  try {
    const pages = await pagesService.getPublicList()
    publishedSlugs.value = pages.map((page) => page.slug)
  } catch {
    publishedSlugs.value = []
  }
})
</script>
