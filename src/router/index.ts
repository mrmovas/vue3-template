import { type RouteRecordRaw } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'


declare module 'vue-router' {
    interface RouteMeta {
        requiresAuth?: boolean;
        layout?: string;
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
    },
    // {
    //     path: '/profile',
    //     component: Profile,
    //     meta: { requiresAuth: true }  // mark as protected
    // },
]
