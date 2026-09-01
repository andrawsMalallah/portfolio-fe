<template>
  <form class="contact-form" @submit.prevent="handleSubmit">
    <div class="form-group">
      <label class="form-label" for="contact-name">Name</label>
      <input
        id="contact-name"
        v-model="form.name"
        type="text"
        class="form-input"
        required
      />
    </div>

    <div class="form-group">
      <label class="form-label" for="contact-email">Email *</label>
      <input
        id="contact-email"
        v-model="form.email"
        type="email"
        class="form-input"
        required
      />
    </div>

    <div class="form-group">
      <label class="form-label" for="contact-subject">Subject</label>
      <input
        id="contact-subject"
        v-model="form.subject"
        type="text"
        class="form-input"
      />
    </div>

    <div class="form-group">
      <label class="form-label" for="contact-body">Message</label>
      <textarea
        id="contact-body"
        v-model="form.body"
        class="form-textarea"
        required
      />
    </div>

    <p v-if="error" class="form-error">{{ error }}</p>
    <p v-if="success" class="form-success">{{ success }}</p>

    <button type="submit" class="btn btn--primary" :disabled="loading">
      {{ loading ? 'Sending…' : 'Send Message' }}
    </button>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { messagesService } from '@/services/messages.service'

const form = reactive({
  name: '',
  email: '',
  subject: '',
  body: '',
})

const loading = ref(false)
const error = ref('')
const success = ref('')

async function handleSubmit() {
  loading.value = true
  error.value = ''
  success.value = ''

  try {
    await messagesService.submitContact({ ...form })
    success.value = 'Message sent successfully.'
    form.name = ''
    form.email = ''
    form.subject = ''
    form.body = ''
  } catch (err) {
    error.value = err.response?.data?.message
      || Object.values(err.response?.data?.errors || {})?.flat()?.[0]
      || 'Failed to send message.'
  } finally {
    loading.value = false
  }
}
</script>
