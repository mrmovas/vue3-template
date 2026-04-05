<script setup>
import { useHead } from '@vueuse/head'

useHead({
    title: 'About — My App',
    meta: [
        { name: 'description', content: 'Learn more about My App.' },
        { property: 'og:title', content: 'About — My App' },
        { property: 'og:description', content: 'Learn more about us.' },
    ],
})
</script>

<template>
    <main>
        <h1>About</h1>
        <p>This is the about page, with its own unique meta tags.</p>
    </main>
</template>