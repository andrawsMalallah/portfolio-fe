<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Settings</h1>
      <p class="dashboard-header__subtitle">Site settings and admin profile</p>
    </header>

    <section class="settings-section">
      <h2 class="settings-section__title">Site Settings</h2>

      <div class="admin-panel">
        <form @submit.prevent="handleSettingSave">
          <div class="admin-form-grid">
            <div class="form-group">
              <label class="form-label" for="setting-key">Key</label>
              <input id="setting-key" v-model="settingForm.key" type="text" class="form-input" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="setting-value">Value</label>
              <input id="setting-value" v-model="settingForm.value" type="text" class="form-input" required />
            </div>
          </div>
          <p v-if="settingError" class="form-error">{{ settingError }}</p>
          <p v-if="settingSuccess" class="form-success">{{ settingSuccess }}</p>
          <button type="submit" class="btn btn--primary" :disabled="settingSaving">
            {{ settingSaving ? 'Saving…' : editingSettingId ? 'Update Setting' : 'Add Setting' }}
          </button>
          <button v-if="editingSettingId" type="button" class="btn" @click="resetSettingForm">Cancel</button>
        </form>
      </div>

      <AdminTable :columns="settingColumns" :items="settings" :loading="settingsLoading">
        <template #actions="{ item }">
          <button type="button" class="btn btn--small" @click="editSetting(item)">Edit</button>
          <button type="button" class="btn btn--small btn--danger" @click="deleteSetting(item.id)">Delete</button>
        </template>
      </AdminTable>
    </section>

    <section class="settings-section">
      <h2 class="settings-section__title">Admin Profile</h2>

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
              <label class="form-label" for="profile-password">New Password</label>
              <input id="profile-password" v-model="profileForm.password" type="password" class="form-input" />
            </div>
            <div class="form-group">
              <label class="form-label" for="profile-password-confirm">Confirm Password</label>
              <input id="profile-password-confirm" v-model="profileForm.password_confirmation" type="password" class="form-input" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="profile-current-password">Current Password</label>
            <input id="profile-current-password" v-model="profileForm.current_password" type="password" class="form-input" required />
          </div>

          <p v-if="profileError" class="form-error">{{ profileError }}</p>
          <p v-if="profileSuccess" class="form-success">{{ profileSuccess }}</p>

          <button type="submit" class="btn btn--primary" :disabled="profileSaving">
            {{ profileSaving ? 'Saving…' : 'Update Profile' }}
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { settingsService } from '@/services/settings.service'
import AdminTable from '@/components/dashboard/AdminTable.vue'

const authStore = useAuthStore()

const settings = ref([])
const settingsLoading = ref(true)
const settingSaving = ref(false)
const editingSettingId = ref(null)
const settingError = ref('')
const settingSuccess = ref('')

const settingForm = reactive({
  key: '',
  value: '',
})

const settingColumns = [
  { key: 'key', label: 'Key' },
  { key: 'value', label: 'Value' },
]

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

async function loadSettings() {
  settingsLoading.value = true
  try {
    settings.value = await settingsService.getAdminList()
  } finally {
    settingsLoading.value = false
  }
}

function resetSettingForm() {
  editingSettingId.value = null
  settingForm.key = ''
  settingForm.value = ''
  settingError.value = ''
  settingSuccess.value = ''
}

function editSetting(setting) {
  editingSettingId.value = setting.id
  settingForm.key = setting.key
  settingForm.value = setting.value
  settingError.value = ''
  settingSuccess.value = ''
}

async function handleSettingSave() {
  settingSaving.value = true
  settingError.value = ''
  settingSuccess.value = ''

  try {
    if (editingSettingId.value) {
      await settingsService.update(editingSettingId.value, { ...settingForm })
      settingSuccess.value = 'Setting updated.'
    } else {
      await settingsService.create({ ...settingForm })
      settingSuccess.value = 'Setting created.'
    }
    resetSettingForm()
    await loadSettings()
  } catch (err) {
    settingError.value = err.response?.data?.message
      || Object.values(err.response?.data?.errors || {})?.flat()?.[0]
      || 'Save failed.'
  } finally {
    settingSaving.value = false
  }
}

async function deleteSetting(id) {
  if (!confirm('Delete this setting?')) return

  try {
    await settingsService.remove(id)
    await loadSettings()
  } catch (err) {
    settingError.value = err.response?.data?.message || 'Delete failed.'
  }
}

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
  loadSettings()
  profileForm.name = authStore.user?.name || ''
  profileForm.email = authStore.user?.email || ''
})
</script>
