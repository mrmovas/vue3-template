import { ViteSSG } from 'vite-ssg'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { routes } from './router'
import App from './App.vue'
import './style.css'

export const createApp = ViteSSG(
    App,
    { routes },
    ({ app }) => {
        const pinia = createPinia()
        if (typeof window !== 'undefined') pinia.use(piniaPluginPersistedstate)
        app.use(pinia)
    }
)