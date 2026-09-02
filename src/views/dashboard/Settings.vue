<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Settings</h1>
      <p class="dashboard-header__subtitle">Manage site content shown on the public site</p>
    </header>

    <section class="settings-section">
      <p v-if="tableError" class="form-error">{{ tableError }}</p>

      <AdminTable :columns="columns" :items="sortedSettings" :loading="settingsLoading">
        <template #cell-label="{ item }">
          {{ settingLabel(item.key) }}
        </template>

        <template #cell-value="{ item }">
          <span class="settings-table__value">{{ truncateValue(item.value) }}</span>
        </template>

        <template #cell-is_visible="{ item }">
          <div class="admin-table__toggle-cell">
            <ToggleSwitch
              :model-value="item.is_visible"
              :label="`Visible: ${settingLabel(item.key)}`"
              :disabled="isToggling(item.id)"
              @update:model-value="(value) => toggleVisible(item, value)"
            />
          </div>
        </template>

        <template #actions="{ item }">
          <button type="button" class="btn btn--small" @click="editSetting(item)">Edit</button>
        </template>
      </AdminTable>

      <div v-if="editingSetting" class="admin-panel">
        <h2 class="admin-panel__title">Edit {{ settingLabel(editingSetting.key) }}</h2>
        <form @submit.prevent="handleSettingSave">
          <div class="form-group">
            <label class="form-label" for="setting-value">Value</label>
            <textarea
              id="setting-value"
              v-model="settingForm.value"
              class="form-textarea"
              rows="3"
              required
            />
          </div>

          <p v-if="settingError" class="form-error">{{ settingError }}</p>
          <p v-if="settingSuccess" class="form-success">{{ settingSuccess }}</p>

          <div class="admin-table__actions">
            <button type="submit" class="btn btn--primary" :disabled="settingSaving">
              {{ settingSaving ? 'Saving…' : 'Save changes' }}
            </button>
            <button type="button" class="btn" @click="cancelEdit">Cancel</button>
          </div>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { settingsService } from '@/services/settings.service'
import AdminTable from '@/components/dashboard/AdminTable.vue'
import ToggleSwitch from '@/components/dashboard/ToggleSwitch.vue'

const SETTING_ORDER = [
  'site_title',
  'hero_headline',
  'bio_text',
  'footer_copyright',
  'social_github',
  'social_linkedin',
  'social_twitter',
]

const SETTING_LABELS = {
  site_title: 'Site title (nav, tab & logo letter)',
  hero_headline: 'Hero headline',
  bio_text: 'Hero bio',
  footer_copyright: 'Footer copyright',
  social_github: 'GitHub URL',
  social_linkedin: 'LinkedIn URL',
  social_twitter: 'Twitter / X URL',
}

const toggleColumnClass = 'admin-table__col--toggle'

const settings = ref([])
const settingsLoading = ref(true)
const settingSaving = ref(false)
const editingSetting = ref(null)
const settingError = ref('')
const settingSuccess = ref('')
const tableError = ref('')
const toggling = ref(null)

const settingForm = reactive({
  value: '',
})

const columns = [
  { key: 'label', label: 'Setting', stackOnMobile: true },
  { key: 'value', label: 'Value', stackOnMobile: true },
  { key: 'is_visible', label: 'Visible', cellClass: toggleColumnClass },
]

const sortedSettings = computed(() => {
  return [...settings.value].sort((a, b) => {
    const indexA = SETTING_ORDER.indexOf(a.key)
    const indexB = SETTING_ORDER.indexOf(b.key)
    return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB)
  })
})

function settingLabel(key) {
  return SETTING_LABELS[key] || key
}

function truncateValue(value) {
  if (!value) {
    return '—'
  }
  return value.length > 60 ? `${value.slice(0, 60)}…` : value
}

function isToggling(id) {
  return toggling.value === id
}

async function loadSettings() {
  settingsLoading.value = true
  tableError.value = ''
  try {
    settings.value = await settingsService.getAdminList()
  } catch (err) {
    tableError.value = err.response?.data?.message || 'Failed to load settings.'
  } finally {
    settingsLoading.value = false
  }
}

function cancelEdit() {
  editingSetting.value = null
  settingError.value = ''
  settingSuccess.value = ''
}

function editSetting(setting) {
  editingSetting.value = setting
  settingForm.value = setting.value || ''
  settingError.value = ''
  settingSuccess.value = ''
}

async function handleSettingSave() {
  if (!editingSetting.value) {
    return
  }

  settingSaving.value = true
  settingError.value = ''
  settingSuccess.value = ''

  try {
    await settingsService.update(editingSetting.value.id, {
      value: settingForm.value,
    })
    settingSuccess.value = 'Setting updated.'
    await loadSettings()
    cancelEdit()
  } catch (err) {
    settingError.value = err.response?.data?.message
      || Object.values(err.response?.data?.errors || {})?.flat()?.[0]
      || 'Save failed.'
  } finally {
    settingSaving.value = false
  }
}

async function toggleVisible(setting, value) {
  toggling.value = setting.id
  tableError.value = ''

  try {
    await settingsService.update(setting.id, { is_visible: value })
    setting.is_visible = value
  } catch (err) {
    tableError.value = err.response?.data?.message || 'Failed to update visibility.'
  } finally {
    toggling.value = null
  }
}

onMounted(loadSettings)
</script>
