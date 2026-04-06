<script setup lang="ts">
    import { computed, watch } from 'vue'
    import { useRouter, useRoute } from 'vue-router'
    import { useAuthStore } from './stores/auth'
    import Concent from './components/Concent.vue'

    const auth = useAuthStore()
    const router = useRouter()
    const route = useRoute()

    // If background verification invalidates the session while on a protected page, redirect
    watch(() => auth.user, (user) => {
        if (!user && auth.isFetched && route.meta.requiresAuth) {
            router.push({ path: '/', query: { redirect: route.fullPath } })
        }
    })

    const layouts = import.meta.glob('./layouts/*.vue', { eager: true }) as Record<string, { default: object }>

    const layout = computed(() => {
        const name = route.meta.layout ?? 'DefaultLayout'
        return layouts[`./layouts/${name}.vue`]?.default
    })
</script>

<template>
    <component :is="layout">
        <RouterView />
    </component>
    <Concent />
</template>
