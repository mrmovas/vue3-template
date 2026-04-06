import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'


export const routes: RouteRecordRaw[] = [
    { path: '/', component: Home },
    { path: '/about', component: About },
    // { 
    //     path: '/profile', 
    //     component: Profile,
    //     meta: { requiresAuth: true }  // mark as protected
    // },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

// Global guard goes here, after createRouter
router.beforeEach(async (to) => {
    const auth = useAuthStore()

    if (!auth.isFetched) {
        await auth.fetchSession()
    }

    if (to.meta.requiresAuth && !auth.isLoggedIn) {
        return { path: '/login', query: { redirect: to.fullPath } }
    }
})

export { router }