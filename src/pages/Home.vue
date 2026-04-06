<script setup lang="ts">
import { useHead } from '@vueuse/head'

useHead({
    title: 'Home — My App',
    meta: [
        { name: 'description', content: 'Welcome to the home page of My App.' },
        { property: 'og:title', content: 'Home — My App' },
        { property: 'og:description', content: 'Welcome to the home page.' },
    ],
})

// check if user is authenticated and redirect if not
// const auth = useAuthStore()
// auth.isLoggedIn
// auth.user
</script>

<template>
    <main class="max-w-4xl mx-auto px-6 py-16">
        <div class="text-center mb-12">
            <h1 class="text-5xl font-bold text-gray-900 mb-4">Welcome Home</h1>
            <p class="text-lg text-gray-500">Meta tags are set per-route using <span class="font-semibold text-blue-600">@vueuse/head</span>.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div class="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div class="text-3xl mb-3">⚡</div>
                <h2 class="text-lg font-semibold mb-1">Fast</h2>
                <p class="text-sm text-gray-500">Powered by Vite for instant hot-module replacement.</p>
            </div>
            <div class="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div class="text-3xl mb-3">🎨</div>
                <h2 class="text-lg font-semibold mb-1">Styled</h2>
                <p class="text-sm text-gray-500">Tailwind CSS utility classes out of the box.</p>
            </div>
            <div class="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div class="text-3xl mb-3">🚦</div>
                <h2 class="text-lg font-semibold mb-1">Routed</h2>
                <p class="text-sm text-gray-500">Vue Router with per-page meta tag support.</p>
            </div>
        </div>
    </main>
</template>