<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Pages</h1>
      <p class="dashboard-header__subtitle">Edit about and contact pages</p>
    </header>

    <p v-if="tableError" class="form-error">{{ tableError }}</p>

    <AdminTable :columns="columns" :items="pages" :loading="loading">
      <template #cell-is_published="{ item }">
        <div class="admin-table__toggle-cell">
          <ToggleSwitch
            :model-value="item.is_published"
            :label="`Published: ${item.title}`"
            :disabled="isToggling(item.id, 'is_published')"
            @update:model-value="(value) => togglePublished(item, value)"
          />
        </div>
      </template>

      <template #cell-show_social_links="{ item }">
        <div class="admin-table__toggle-cell">
          <ToggleSwitch
            v-if="item.type === 'about'"
            :model-value="item.content?.show_social_links !== false"
            :label="`Social links: ${item.title}`"
            :disabled="isToggling(item.id, 'show_social_links')"
            @update:model-value="(value) => toggleSocialLinks(item, value)"
          />
          <span v-else class="admin-table__na">—</span>
        </div>
      </template>

      <template #cell-form_enabled="{ item }">
        <div class="admin-table__toggle-cell">
          <ToggleSwitch
            v-if="item.type === 'contact'"
            :model-value="item.content?.form_enabled !== false"
            :label="`Contact form: ${item.title}`"
            :disabled="isToggling(item.id, 'form_enabled')"
            @update:model-value="(value) => toggleContactForm(item, value)"
          />
          <span v-else class="admin-table__na">—</span>
        </div>
      </template>

      <template #actions="{ item }">
        <button type="button" class="btn btn--small" @click="editPage(item)">Edit</button>
      </template>
    </AdminTable>

    <div v-if="editingId" class="admin-panel">
      <h2 class="admin-panel__title">Edit {{ editingPage?.title }}</h2>
      <form @submit.prevent="handleSave">
        <div class="form-group">
          <label class="form-label" for="page-title">Title</label>
          <input id="page-title" v-model="form.title" type="text" class="form-input" required />
        </div>

        <div v-if="editingPage?.type === 'about'" class="form-group">
          <label class="form-label" for="page-body">Body</label>
          <textarea id="page-body" v-model="form.content.body" class="form-textarea" />
        </div>

        <div v-if="editingPage?.type === 'contact'" class="admin-form-grid">
          <div class="form-group">
            <label class="form-label" for="page-email">Display email</label>
            <input id="page-email" v-model="form.content.display_email" type="email" class="form-input" />
          </div>
          <div class="form-group">
            <label class="form-label" for="page-phone">Display phone</label>
            <input id="page-phone" v-model="form.content.display_phone" type="text" class="form-input" />
          </div>
        </div>

        <p v-if="formError" class="form-error">{{ formError }}</p>
        <p v-if="formSuccess" class="form-success">{{ formSuccess }}</p>

        <div class="admin-table__actions">
          <button type="submit" class="btn btn--primary" :disabled="saving">
            {{ saving ? 'Saving…' : 'Save changes' }}
          </button>
          <button type="button" class="btn" @click="cancelEdit">Cancel</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { pagesService } from '@/services/pages.service'
import AdminTable from '@/components/dashboard/AdminTable.vue'
import ToggleSwitch from '@/components/dashboard/ToggleSwitch.vue'

const toggleColumnClass = 'admin-table__col--toggle'

const pages = ref([])
const loading = ref(true)
const saving = ref(false)
const editingId = ref(null)
const editingPage = ref(null)
const formError = ref('')
const formSuccess = ref('')
const tableError = ref('')
const toggling = ref(null)

const defaultContent = () => ({
  body: '',
  show_social_links: true,
  display_email: '',
  display_phone: '',
  form_enabled: true,
})

const form = reactive({
  title: '',
  content: defaultContent(),
})

const columns = [
  { key: 'title', label: 'Title', stackOnMobile: true },
  { key: 'slug', label: 'Slug', stackOnMobile: true },
  { key: 'is_published', label: 'Published', cellClass: toggleColumnClass },
  { key: 'show_social_links', label: 'Social', cellClass: toggleColumnClass },
  { key: 'form_enabled', label: 'Form', cellClass: toggleColumnClass },
]

function isToggling(pageId, field) {
  return toggling.value === `${pageId}:${field}`
}

async function loadPages() {
  loading.value = true
  tableError.value = ''
  try {
    pages.value = await pagesService.getAdminList()
  } catch (err) {
    tableError.value = err.response?.data?.message || 'Failed to load pages.'
  } finally {
    loading.value = false
  }
}

function cancelEdit() {
  editingId.value = null
  editingPage.value = null
  formError.value = ''
  formSuccess.value = ''
}

function editPage(page) {
  editingId.value = page.id
  editingPage.value = page
  form.title = page.title
  form.content = { ...defaultContent(), ...page.content }
  formError.value = ''
  formSuccess.value = ''
}

async function handleSave() {
  if (!editingId.value || !editingPage.value) {
    return
  }

  saving.value = true
  formError.value = ''
  formSuccess.value = ''

  try {
    await pagesService.update(editingId.value, {
      title: form.title,
      content: { ...form.content },
      is_published: editingPage.value.is_published,
    })
    formSuccess.value = 'Page updated.'
    await loadPages()
    cancelEdit()
  } catch (err) {
    formError.value = err.response?.data?.message
      || Object.values(err.response?.data?.errors || {})?.flat()?.[0]
      || 'Save failed.'
  } finally {
    saving.value = false
  }
}

async function togglePublished(page, value) {
  toggling.value = `${page.id}:is_published`
  tableError.value = ''

  try {
    await pagesService.update(page.id, { is_published: value })
    page.is_published = value
    if (editingPage.value?.id === page.id) {
      editingPage.value.is_published = value
    }
  } catch (err) {
    tableError.value = err.response?.data?.message || 'Failed to update published status.'
  } finally {
    toggling.value = null
  }
}

async function toggleContentField(page, field, value) {
  toggling.value = `${page.id}:${field}`
  tableError.value = ''

  try {
    const content = { ...page.content, [field]: value }
    await pagesService.update(page.id, { content })
    page.content = content
    if (editingPage.value?.id === page.id) {
      form.content[field] = value
    }
  } catch (err) {
    tableError.value = err.response?.data?.message || 'Failed to update page setting.'
  } finally {
    toggling.value = null
  }
}

function toggleSocialLinks(page, value) {
  return toggleContentField(page, 'show_social_links', value)
}

function toggleContactForm(page, value) {
  return toggleContentField(page, 'form_enabled', value)
}

onMounted(loadPages)
</script>
