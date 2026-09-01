<template>
  <div class="image-uploader">
    <div v-if="previewUrl || modelValue" class="image-uploader__preview">
      <img :src="previewUrl || modelValue" alt="Upload preview" />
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
import { ref } from 'vue'
import { settingsService } from '@/services/settings.service'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue', 'uploaded'])

const fileInput = ref(null)
const previewUrl = ref('')
const uploading = ref(false)
const error = ref('')

function triggerFileInput() {
  fileInput.value?.click()
}

async function handleFileChange(event) {
  const file = event.target.files?.[0]
  if (!file) return

  previewUrl.value = URL.createObjectURL(file)
  uploading.value = true
  error.value = ''

  try {
    const result = await settingsService.uploadImage(file)
    emit('update:modelValue', result.path)
    emit('uploaded', result)
  } catch (err) {
    error.value = err.response?.data?.message || 'Upload failed.'
    previewUrl.value = ''
  } finally {
    uploading.value = false
    event.target.value = ''
  }
}
</script>
