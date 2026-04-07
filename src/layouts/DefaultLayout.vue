<script setup lang="ts">
import { useHead } from '@vueuse/head'
import app from '@/config/app'

//COMPONENTS
import Header from '@/components/Header.vue'

const siteUrl = window.location.origin

useHead({
    titleTemplate: (title) => title ? `${title} · ${app.name}` : app.name,
    meta: [
        { name: 'description', content: app.description },
        { name: 'robots', content: 'index, follow' },

        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: app.name },
        { property: 'og:image', content: `${siteUrl}${app.ogImage}` },
        { property: 'og:url', content: siteUrl },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        // { name: 'twitter:site', content: app.twitter }, Twitter username is optional
        { name: 'twitter:image', content: `${siteUrl}${app.ogImage}` },
    ],
})
</script>




<template>
    <div class="min-h-screen" style="background-color: var(--color-bg);">
        <Header />
        <slot />
    </div>
</template>