import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

import '@/styles/variables.css'
import '@/styles/base.css'
import '@/styles/layout.css'
import '@/styles/hero.css'
import '@/styles/project-card.css'
import '@/styles/contact.css'
import '@/styles/forms.css'
import '@/styles/dashboard.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
