<script setup lang="ts">
    import { onMounted } from 'vue'
    import Concent from './components/Concent.vue'

    onMounted(async () => {
        const { useAuthStore } = await import('./stores/auth')
        const auth = useAuthStore()
        auth.fetchSession()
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
