<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Profile</h1>
      <p class="dashboard-header__subtitle">Update your admin account</p>
    </header>

    <div class="admin-panel">
      <form @submit.prevent="handleProfileSave">
        <div class="admin-form-grid">
          <div class="form-group">
            <label class="form-label" for="profile-name">Name</label>
            <input id="profile-name" v-model="profileForm.name" type="text" class="form-input" />
          </div>
          <div class="form-group">
            <label class="form-label" for="profile-email">Email</label>
            <input id="profile-email" v-model="profileForm.email" type="email" class="form-input" />
          </div>
        </div>

        <div class="admin-form-grid">
          <div class="form-group">
            <label class="form-label" for="profile-password">New password</label>
            <input id="profile-password" v-model="profileForm.password" type="password" class="form-input" />
          </div>
          <div class="form-group">
            <label class="form-label" for="profile-password-confirm">Confirm password</label>
            <input
              id="profile-password-confirm"
              v-model="profileForm.password_confirmation"
              type="password"
              class="form-input"
            />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="profile-current-password">Current password</label>
          <input
            id="profile-current-password"
            v-model="profileForm.current_password"
            type="password"
            class="form-input"
            required
          />
        </div>

        <p v-if="profileError" class="form-error">{{ profileError }}</p>
        <p v-if="profileSuccess" class="form-success">{{ profileSuccess }}</p>

        <button type="submit" class="btn btn--primary" :disabled="profileSaving">
          {{ profileSaving ? 'Saving…' : 'Update profile' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const profileForm = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  current_password: '',
})

const profileSaving = ref(false)
const profileError = ref('')
const profileSuccess = ref('')

async function handleProfileSave() {
  profileSaving.value = true
  profileError.value = ''
  profileSuccess.value = ''

  const payload = {
    current_password: profileForm.current_password,
  }

  if (profileForm.name) payload.name = profileForm.name
  if (profileForm.email) payload.email = profileForm.email
  if (profileForm.password) {
    payload.password = profileForm.password
    payload.password_confirmation = profileForm.password_confirmation
  }

  try {
    await authStore.updateProfile(payload)
    profileSuccess.value = 'Profile updated.'
    profileForm.password = ''
    profileForm.password_confirmation = ''
    profileForm.current_password = ''
  } catch {
    profileError.value = authStore.error
  } finally {
    profileSaving.value = false
  }
}

onMounted(() => {
  profileForm.name = authStore.user?.name || ''
  profileForm.email = authStore.user?.email || ''
})
</script>
