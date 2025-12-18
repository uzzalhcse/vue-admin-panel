import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/index.css'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.use(router)

app.mount('#app')

// Initialize appearance store after app is mounted
import { useAppearanceStore } from './stores/appearance'
const appearanceStore = useAppearanceStore()
appearanceStore.init()
