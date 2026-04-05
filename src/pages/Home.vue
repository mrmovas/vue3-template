<script setup>
import { useHead } from '@vueuse/head'

useHead({
    title: 'Home — My App',
    meta: [
        { name: 'description', content: 'Welcome to the home page of My App.' },
        { property: 'og:title', content: 'Home — My App' },
        { property: 'og:description', content: 'Welcome to the home page.' },
    ],
})
</script>

<template>
    <main>
        <h1>Home</h1>
        <p>This is the home page. Meta tags are set per-route!</p>
    </main>
</template>