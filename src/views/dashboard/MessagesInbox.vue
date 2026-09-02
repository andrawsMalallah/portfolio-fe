<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Messages</h1>
      <p class="dashboard-header__subtitle">Contact form submissions</p>
    </header>

    <p v-if="loading" class="loading-text">Loading messages…</p>
    <p v-else-if="error" class="error-text">{{ error }}</p>
    <p v-else-if="!messages.length" class="empty-text">No messages yet.</p>

    <div v-else>
      <article
        v-for="message in messages"
        :key="message.id"
        :class="['message-item', { 'message-item--unread': !message.is_read }]"
      >
        <div class="message-item__header">
          <div>
            <strong>{{ message.name }}</strong>
            <span class="message-item__meta"> — {{ message.email }}</span>
          </div>
          <div class="admin-table__actions">
            <button
              v-if="!message.is_read"
              type="button"
              class="btn btn--small"
              @click="markRead(message.id)"
            >
              Mark Read
            </button>
            <span v-else class="message-item__read-label">Read</span>
            <button
              type="button"
              class="btn btn--small btn--danger"
              @click="deleteMessage(message.id)"
            >
              Delete
            </button>
          </div>
        </div>
        <p v-if="message.subject"><strong>Subject:</strong> {{ message.subject }}</p>
        <p>{{ message.body }}</p>
        <p class="message-item__meta">{{ formatDate(message.created_at) }}</p>
      </article>
    </div>

    <AdminPagination :meta="paginationMeta" @page-change="changePage" />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { messagesService } from '@/services/messages.service'
import AdminPagination from '@/components/dashboard/AdminPagination.vue'

const messages = ref([])
const loading = ref(true)
const error = ref('')
const currentPage = ref(1)
const paginationMeta = ref(null)

async function loadMessages() {
  loading.value = true
  error.value = ''

  try {
    const result = await messagesService.getAdminList(currentPage.value)
    messages.value = result.items
    paginationMeta.value = result.meta

    if (result.meta && result.meta.last_page > 0 && currentPage.value > result.meta.last_page) {
      currentPage.value = result.meta.last_page
      await loadMessages()
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load messages.'
  } finally {
    loading.value = false
  }
}

function changePage(page) {
  currentPage.value = page
  loadMessages()
}

async function markRead(id) {
  try {
    const updated = await messagesService.markRead(id)
    const index = messages.value.findIndex((m) => m.id === id)
    if (index !== -1) {
      messages.value[index] = updated
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to update message.'
  }
}

async function deleteMessage(id) {
  if (!confirm('Delete this message?')) {
    return
  }

  try {
    await messagesService.remove(id)
    await loadMessages()
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to delete message.'
  }
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleString()
}

onMounted(loadMessages)
</script>
