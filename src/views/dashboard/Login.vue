<template>
  <div class="login-page">
    <div class="ambient-layer ambient-grid" aria-hidden="true"></div>
    <div class="ambient-layer ambient-glow" aria-hidden="true"></div>

    <div class="login-card hud-frame hud-frame--static">
      <p class="page-header__eyebrow">Admin access</p>
      <h1 class="login-card__title">Sign in</h1>
      <p class="login-card__subtitle">Manage your portfolio content</p>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label class="form-label" for="email">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            class="form-input"
            required
            autocomplete="email"
          />
        </div>

        <div class="form-group">
          <label class="form-label" for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="form-input"
            required
            autocomplete="current-password"
          />
        </div>

        <p v-if="authStore.error" class="form-error">{{ authStore.error }}</p>

        <button type="submit" class="btn btn--primary btn--full" :disabled="authStore.loading">
          {{ authStore.loading ? 'Signing in…' : 'Sign in' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')

function safeRedirect(target) {
  if (typeof target === 'string' && target.startsWith('/') && !target.startsWith('//')) {
    return target
  }

  return '/dashboard'
}

async function handleLogin() {
  try {
    await authStore.login(email.value, password.value)
    const redirect = safeRedirect(route.query.redirect)
    router.push(redirect)
  } catch {
    // Error shown via authStore.error
  }
}
</script>
