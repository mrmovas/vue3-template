import { ViteSSG } from 'vite-ssg'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { routes } from './router'
import { useAuthStore } from './stores/auth'
import App from './App.vue'
import './style.css'

export const createApp = ViteSSG(
    App,
    { routes },
    ({ app, router }) => {
        const pinia = createPinia()
        if (typeof window !== 'undefined') pinia.use(piniaPluginPersistedstate)

        // APP PLUGINS
        app.use(pinia)


        // ROUTER GUARD
        router.beforeEach(async (to) => {
            if (typeof window === 'undefined') return  // skip during SSR

            const auth = useAuthStore()

            // Protected route - must have valid session
            if (to.meta.requiresAuth) {
                
                // Cached session - let through immediately, re-validate in background
                // App.vue watches for invalidation and will redirect if needed
                if (auth.isLoggedIn) auth.verifySession()
                
                // No cache, first visit - must wait for the server
                else if (!auth.isFetched) {
                    await auth.fetchSession()
                    if (!auth.isLoggedIn) return { path: '/', query: { redirect: to.fullPath } }
                } 
                
                // Already fetched, no user - redirect
                else {
                    return { path: '/', query: { redirect: to.fullPath } }
                }
            } 
            
            // Public route - fetch or verify in background, never block
            else if (!auth.isFetched) {
                auth.isLoggedIn ? auth.verifySession() : auth.fetchSession()
            }
        })
    }
)
