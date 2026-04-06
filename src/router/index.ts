import { type RouteRecordRaw } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'


declare module 'vue-router' {
    interface RouteMeta {
        requiresAuth?: boolean;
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
        meta: { requiresAuth: true }
    },
    // {
    //     path: '/profile',
    //     component: Profile,
    //     meta: { requiresAuth: true }  // mark as protected
    // },
]
