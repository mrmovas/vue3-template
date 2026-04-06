<script setup lang="ts">
import { useHead } from '@vueuse/head'
import app from '@/config/app'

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

function setLinkColor(event: MouseEvent, color: string): void {
    const target = event.currentTarget as HTMLElement | null;
    if (target) {
        target.style.color = color;
    }
}
</script>




<template>
    <div class="min-h-screen" style="background-color: var(--color-bg);">
        <nav class="flex justify-center gap-8 items-center px-6 py-4 border-b" style="background-color: var(--color-surface); border-color: var(--color-border);">
            <RouterLink
                to="/"
                class="font-medium transition-colors"
                style="color: var(--color-muted);"
                @mouseenter="setLinkColor($event, 'var(--color-accent)')"
                @mouseleave="setLinkColor($event, 'var(--color-muted)')"
            >
                Home
            </RouterLink>
            <RouterLink
                to="/about"
                class="font-medium transition-colors"
                style="color: var(--color-muted);"
                @mouseenter="setLinkColor($event, 'var(--color-accent)')"
                @mouseleave="setLinkColor($event, 'var(--color-muted)')"
            >
                About
            </RouterLink>
        </nav>
        <slot />
    </div>
</template>