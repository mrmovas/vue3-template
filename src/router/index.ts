import { type RouteRecordRaw } from 'vue-router'
import Home from '@/pages/Home.vue'
import About from '@/pages/About.vue'
import NotFound from '@/pages/NotFound.vue'


declare module 'vue-router' {
    interface RouteMeta {
        requiresAuth?: boolean;   // redirect to /login if not logged in
        requiresAdmin?: boolean;  // redirect to 404 if not authorized (hides page existence)
        layout?: string; // optional layout override, defaults to 'DefaultLayout'
    }
}


export const routes: RouteRecordRaw[] = [
    {
        path: '/',
        component: Home,
    },
    {
        path: '/about',
        component: About,
        meta: { requiresAdmin: true }, // only logged-in users can see this page
    },
    // {
    //     path: '/profile',
    //     component: Profile,
    //     meta: { requiresAuth: true }
    // },
    // {
    //     path: '/admin',
    //     component: Admin,
    //     meta: { requiresAuth: true, requiresAdmin: true }
    // },

    { path: '/404', component: NotFound },
    { path: '/:pathMatch(.*)*', component: NotFound },
]
