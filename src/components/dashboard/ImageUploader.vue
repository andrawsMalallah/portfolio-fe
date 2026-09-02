<template>
  <div class="image-uploader">
    <div v-if="displaySrc" class="image-uploader__preview">
      <img :src="displaySrc" alt="Upload preview" />
    </div>
    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      class="visually-hidden"
      @change="handleFileChange"
    />
    <button type="button" class="btn btn--small" :disabled="uploading" @click="triggerFileInput">
      {{ uploading ? 'Uploading…' : 'Choose Image' }}
    </button>
    <p v-if="error" class="form-error">{{ error }}</p>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { settingsService } from '@/services/settings.service'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const fileInput = ref(null)
const previewUrl = ref('')
const uploading = ref(false)
const error = ref('')

const displaySrc = computed(() => {
  if (previewUrl.value) {
    return previewUrl.value
  }

  return storageUrl(props.modelValue)
})

function storageUrl(path) {
  if (!path) {
    return ''
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }

  const apiUrl = import.meta.env.VITE_API_URL
  if (!apiUrl) {
    return ''
  }

  const apiBase = apiUrl.replace(/\/api\/?$/, '')

  return `${apiBase}/storage/${path.replace(/^\//, '')}`
}

function clearPreview() {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
    previewUrl.value = ''
  }

  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

function triggerFileInput() {
  fileInput.value?.click()
}

async function handleFileChange(event) {
  const file = event.target.files?.[0]
  if (!file) {
    return
  }

  clearPreview()
  previewUrl.value = URL.createObjectURL(file)
  uploading.value = true
  error.value = ''

  try {
    const result = await settingsService.uploadImage(file)
    emit('update:modelValue', result.path)
  } catch (err) {
    error.value = err.response?.data?.message || 'Upload failed.'
    clearPreview()
  } finally {
    uploading.value = false
    event.target.value = ''
  }
}

watch(
  () => props.modelValue,
  (value) => {
    if (!value) {
      clearPreview()
    }
  },
)
</script>
