<script setup lang="ts">
import { useHead } from '@vueuse/head'
import { useRouter } from 'vue-router'

useHead({ title: '404 · Page Not Found' })

const router = useRouter()
</script>

<template>
    <main class="min-h-[calc(100vh-65px)] flex flex-col items-center justify-center px-6 text-center">
        <p class="text-8xl font-black mb-4" style="color: var(--color-accent);">404</p>
        <h1 class="text-2xl font-bold mb-2" style="color: var(--color-text);">Page not found</h1>
        <p class="text-sm mb-8 max-w-sm" style="color: var(--color-muted);">
            The page you're looking for doesn't exist or has been moved.
        </p>
        <button
            class="px-5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
            style="background-color: var(--color-accent); color: #fff;"
            @click="router.push('/')"
        >
            Go home
        </button>
    </main>
</template>
