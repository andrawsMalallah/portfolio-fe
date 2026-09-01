<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Projects</h1>
      <p class="dashboard-header__subtitle">Manage portfolio projects</p>
    </header>

    <div class="admin-panel">
      <h2 class="admin-panel__title">{{ editingId ? 'Edit Project' : 'New Project' }}</h2>
      <form @submit.prevent="handleSave">
        <div class="admin-form-grid">
          <div class="form-group">
            <label class="form-label" for="project-name">Name</label>
            <input id="project-name" v-model="form.name" type="text" class="form-input" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="project-slug">Slug</label>
            <input id="project-slug" v-model="form.slug" type="text" class="form-input" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="project-tagline">Tagline</label>
            <input id="project-tagline" v-model="form.tagline" type="text" class="form-input" />
          </div>
          <div class="form-group">
            <label class="form-label" for="project-status">Status</label>
            <select id="project-status" v-model="form.status" class="form-select">
              <option value="live">Live</option>
              <option value="in_progress">In Progress</option>
              <option value="archived">Archived</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="project-sort">Sort Order</label>
            <input id="project-sort" v-model.number="form.sort_order" type="number" class="form-input" min="0" />
          </div>
          <div class="form-group">
            <label class="checkbox-label">
              <input v-model="form.featured" type="checkbox" />
              Featured
            </label>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="project-description">Description</label>
          <textarea id="project-description" v-model="form.description" class="form-textarea" />
        </div>

        <div class="form-group">
          <label class="form-label" for="project-full-description">Full Description</label>
          <textarea id="project-full-description" v-model="form.full_description" class="form-textarea" />
        </div>

        <div class="admin-form-grid">
          <div class="form-group">
            <label class="form-label" for="project-live-url">Live URL</label>
            <input id="project-live-url" v-model="form.live_url" type="url" class="form-input" />
          </div>
          <div class="form-group">
            <label class="form-label" for="project-repo-url">Repo URL</label>
            <input id="project-repo-url" v-model="form.repo_url" type="url" class="form-input" />
          </div>
        </div>

        <div class="admin-form-grid">
          <div class="form-group">
            <label class="form-label">Thumbnail</label>
            <ImageUploader v-model="form.thumbnail_path" />
          </div>
          <div class="form-group">
            <label class="form-label">Cover Image</label>
            <ImageUploader v-model="form.cover_image_path" />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="project-tech">Tech Stack (comma-separated)</label>
          <input id="project-tech" v-model="techStackInput" type="text" class="form-input" />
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

    <AdminTable
      :columns="columns"
      :items="projects"
      :loading="loading"
    >
      <template #actions="{ item }">
        <button type="button" class="btn btn--small" @click="editProject(item)">Edit</button>
        <button type="button" class="btn btn--small btn--danger" @click="deleteProject(item.id)">Delete</button>
      </template>
    </AdminTable>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { projectsService } from '@/services/projects.service'
import AdminTable from '@/components/dashboard/AdminTable.vue'
import ImageUploader from '@/components/dashboard/ImageUploader.vue'

const projects = ref([])
const loading = ref(true)
const saving = ref(false)
const editingId = ref(null)
const formError = ref('')
const formSuccess = ref('')

const form = reactive({
  name: '',
  slug: '',
  tagline: '',
  description: '',
  full_description: '',
  tech_stack: [],
  thumbnail_path: '',
  cover_image_path: '',
  live_url: '',
  repo_url: '',
  status: 'live',
  featured: false,
  sort_order: 0,
})

const techStackInput = computed({
  get: () => form.tech_stack.join(', '),
  set: (value) => {
    form.tech_stack = value.split(',').map((t) => t.trim()).filter(Boolean)
  },
})

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'slug', label: 'Slug' },
  { key: 'status', label: 'Status' },
  { key: 'featured', label: 'Featured' },
  { key: 'sort_order', label: 'Order' },
]

async function loadProjects() {
  loading.value = true
  try {
    projects.value = await projectsService.getAdminList()
  } finally {
    loading.value = false
  }
}

function resetForm() {
  editingId.value = null
  Object.assign(form, {
    name: '',
    slug: '',
    tagline: '',
    description: '',
    full_description: '',
    tech_stack: [],
    thumbnail_path: '',
    cover_image_path: '',
    live_url: '',
    repo_url: '',
    status: 'live',
    featured: false,
    sort_order: 0,
  })
  formError.value = ''
  formSuccess.value = ''
}

function editProject(project) {
  editingId.value = project.id
  Object.assign(form, {
    name: project.name,
    slug: project.slug,
    tagline: project.tagline || '',
    description: project.description || '',
    full_description: project.full_description || '',
    tech_stack: project.tech_stack || [],
    thumbnail_path: project.thumbnail_path || '',
    cover_image_path: project.cover_image_path || '',
    live_url: project.live_url || '',
    repo_url: project.repo_url || '',
    status: project.status,
    featured: project.featured,
    sort_order: project.sort_order,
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
      await projectsService.update(editingId.value, { ...form })
      formSuccess.value = 'Project updated.'
    } else {
      await projectsService.create({ ...form })
      formSuccess.value = 'Project created.'
    }
    resetForm()
    await loadProjects()
  } catch (err) {
    formError.value = err.response?.data?.message
      || Object.values(err.response?.data?.errors || {})?.flat()?.[0]
      || 'Save failed.'
  } finally {
    saving.value = false
  }
}

async function deleteProject(id) {
  if (!confirm('Delete this project?')) return

  try {
    await projectsService.remove(id)
    await loadProjects()
  } catch (err) {
    formError.value = err.response?.data?.message || 'Delete failed.'
  }
}

onMounted(loadProjects)
</script>
