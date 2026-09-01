<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Pages</h1>
      <p class="dashboard-header__subtitle">Edit about, contact, and custom pages</p>
    </header>

    <div class="admin-panel">
      <h2 class="admin-panel__title">{{ editingId ? 'Edit Page' : 'New Page' }}</h2>
      <form @submit.prevent="handleSave">
        <div class="admin-form-grid">
          <div class="form-group">
            <label class="form-label" for="page-title">Title</label>
            <input id="page-title" v-model="form.title" type="text" class="form-input" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="page-slug">Slug</label>
            <input id="page-slug" v-model="form.slug" type="text" class="form-input" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="page-type">Type</label>
            <select id="page-type" v-model="form.type" class="form-select">
              <option value="about">About</option>
              <option value="contact">Contact</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          <div class="form-group">
            <label class="checkbox-label">
              <input v-model="form.is_published" type="checkbox" />
              Published
            </label>
          </div>
        </div>

        <div v-if="form.type === 'about'" class="form-group">
          <label class="form-label" for="page-body">Body</label>
          <textarea id="page-body" v-model="form.content.body" class="form-textarea" />
          <label class="checkbox-label">
            <input v-model="form.content.show_social_links" type="checkbox" />
            Show social links
          </label>
        </div>

        <div v-if="form.type === 'contact'">
          <div class="admin-form-grid">
            <div class="form-group">
              <label class="form-label" for="page-email">Display Email</label>
              <input id="page-email" v-model="form.content.display_email" type="email" class="form-input" />
            </div>
            <div class="form-group">
              <label class="form-label" for="page-phone">Display Phone</label>
              <input id="page-phone" v-model="form.content.display_phone" type="text" class="form-input" />
            </div>
          </div>
          <label class="checkbox-label">
            <input v-model="form.content.form_enabled" type="checkbox" />
            Enable contact form
          </label>
        </div>

        <div v-if="form.type === 'custom'" class="form-group">
          <label class="form-label" for="page-custom-body">Body</label>
          <textarea id="page-custom-body" v-model="form.content.body" class="form-textarea" />
        </div>

        <p v-if="formError" class="form-error">{{ formError }}</p>
        <p v-if="formSuccess" class="form-success">{{ formSuccess }}</p>

        <div class="admin-table__actions">
          <button type="submit" class="btn btn--primary" :disabled="saving">
            {{ saving ? 'Saving…' : editingId ? 'Update' : 'Create' }}
          </button>
          <button v-if="editingId" type="button" class="btn" @click="resetForm">Cancel</button>
        </div>
      </form>
    </div>

    <AdminTable :columns="columns" :items="pages" :loading="loading">
      <template #actions="{ item }">
        <button type="button" class="btn btn--small" @click="editPage(item)">Edit</button>
        <button type="button" class="btn btn--small btn--danger" @click="deletePage(item.id)">Delete</button>
      </template>
    </AdminTable>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { pagesService } from '@/services/pages.service'
import AdminTable from '@/components/dashboard/AdminTable.vue'

const pages = ref([])
const loading = ref(true)
const saving = ref(false)
const editingId = ref(null)
const formError = ref('')
const formSuccess = ref('')

const defaultContent = () => ({
  body: '',
  show_social_links: true,
  display_email: '',
  display_phone: '',
  form_enabled: true,
})

const form = reactive({
  title: '',
  slug: '',
  type: 'custom',
  content: defaultContent(),
  is_published: true,
})

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'slug', label: 'Slug' },
  { key: 'type', label: 'Type' },
  { key: 'is_published', label: 'Published' },
]

async function loadPages() {
  loading.value = true
  try {
    pages.value = await pagesService.getAdminList()
  } finally {
    loading.value = false
  }
}

function resetForm() {
  editingId.value = null
  Object.assign(form, {
    title: '',
    slug: '',
    type: 'custom',
    content: defaultContent(),
    is_published: true,
  })
  formError.value = ''
  formSuccess.value = ''
}

function editPage(page) {
  editingId.value = page.id
  Object.assign(form, {
    title: page.title,
    slug: page.slug,
    type: page.type,
    content: { ...defaultContent(), ...page.content },
    is_published: page.is_published,
  })
  formError.value = ''
  formSuccess.value = ''
}

async function handleSave() {
  saving.value = true
  formError.value = ''
  formSuccess.value = ''

  try {
    if (editingId.value) {
      await pagesService.update(editingId.value, { ...form })
      formSuccess.value = 'Page updated.'
    } else {
      await pagesService.create({ ...form })
      formSuccess.value = 'Page created.'
    }
    resetForm()
    await loadPages()
  } catch (err) {
    formError.value = err.response?.data?.message
      || Object.values(err.response?.data?.errors || {})?.flat()?.[0]
      || 'Save failed.'
  } finally {
    saving.value = false
  }
}

async function deletePage(id) {
  if (!confirm('Delete this page?')) return

  try {
    await pagesService.remove(id)
    await loadPages()
  } catch (err) {
    formError.value = err.response?.data?.message || 'Delete failed.'
  }
}

onMounted(loadPages)
</script>
