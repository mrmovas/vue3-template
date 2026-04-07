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

            // ----- PROTECTED ROUTES --------------------------------------------------
            // Resolve session once before checking any protected route
            if (to.meta.requiresAuth || to.meta.requiresAdmin || to.meta.onlyUnauthenticated) {
                // Fetch session if not yet resolved
                if (!auth.isFetched) await auth.fetchSession()
                else auth.verifySession() // otherwise silently re-validate in background

                // Admin pages - 404 for everyone who isn't a logged-in admin
                // 404 instead of 403/401 to hide page existence from non-admins
                if (to.meta.requiresAdmin) {
                    if(auth.isLoggedIn && auth.isAdmin) return // is admin, allow
                    return { path: '/404' } // redirect to 404 - hides page existence
                }

                // Auth-only pages - redirect to login if not logged in
                if (to.meta.requiresAuth && !auth.isLoggedIn) {
                    return { path: '/login', query: { redirect: to.fullPath } }
                }

                // Unauthenticated-only pages - redirect to home if already logged in
                if (to.meta.onlyUnauthenticated && auth.isLoggedIn) {
                    return { path: '/' }
                }
            }


            // ----- PUBLIC ROUTES --------------------------------------------------
            // Silently fetch or re-validate in background, never block navigation
            else {
                if (!auth.isFetched) auth.fetchSession()        // first visit
                else if (auth.isLoggedIn) auth.verifySession()  // re-validate if logged in
            }
        })
    }
)
