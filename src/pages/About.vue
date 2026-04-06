<script setup lang="ts">
import { useHead } from '@vueuse/head'

const description = 'Learn more about this Vue 3 starter template and everything it includes.'

useHead({
    title: 'About',
    meta: [
        { name: 'description', content: description },
        { property: 'og:title', content: 'About' },
        { property: 'og:description', content: description },
        { name: 'twitter:title', content: 'About' },
        { name: 'twitter:description', content: description },
    ],
})
</script>

<template>
    <main class="max-w-3xl mx-auto px-6 py-16">
        <h1 class="text-5xl font-bold text-gray-900 mb-4">About</h1>
        <p class="text-gray-500 text-lg mb-10">This is the about page, with its own unique meta tags.</p>

        <div class="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 space-y-4">
            <h2 class="text-xl font-semibold text-gray-800">What is this template?</h2>
            <p class="text-gray-600 leading-relaxed">
                This is a Vue 3 starter template with Vite, Vue Router, Tailwind CSS, and per-route meta tag management via <span class="font-medium text-blue-600">@vueuse/head</span>. It's designed to be a clean, minimal foundation for your next project.
            </p>
            <ul class="list-disc list-inside text-gray-600 space-y-1 text-sm">
                <li>Vue 3 with <code class="bg-gray-100 px-1 rounded">script setup</code></li>
                <li>Vite for fast builds</li>
                <li>Vue Router for client-side routing</li>
                <li>Tailwind CSS for utility-first styling</li>
                <li>@vueuse/head for SEO meta tags</li>
            </ul>
        </div>
    </main>
</template>