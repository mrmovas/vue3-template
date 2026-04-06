<script setup lang="ts">
    import { watch } from 'vue'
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
</script>

<template>
    <div class="min-h-screen" style="background-color: var(--color-bg); color: white;">
        <nav class="flex justify-center gap-8 items-center px-6 py-4 border-b" style="background-color: var(--color-surface); border-color: var(--color-border);">
            <RouterLink
                to="/"
                class="font-medium transition-colors"
                style="color: var(--color-muted);"
                @mouseenter="e => (e.target as HTMLElement).style.color = 'var(--color-accent)'"
                @mouseleave="e => (e.target as HTMLElement).style.color = 'var(--color-muted)'"
            >Home</RouterLink>
            <RouterLink
                to="/about"
                class="font-medium transition-colors"
                style="color: var(--color-muted);"
                @mouseenter="e => (e.target as HTMLElement).style.color = 'var(--color-accent)'"
                @mouseleave="e => (e.target as HTMLElement).style.color = 'var(--color-muted)'"
            >About</RouterLink>
        </nav>
        <RouterView />
        <Concent />
    </div>
</template>
