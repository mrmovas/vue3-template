<script setup lang="ts">
import { useHead } from '@vueuse/head'
import { useAuthStore } from '@/stores/auth'
import app from '@/config/app'

const authStore = useAuthStore()

useHead({
    title: 'Home',
    meta: [
        { name: 'description', content: app.description },
        { property: 'og:title', content: app.name },
        { property: 'og:description', content: app.description },
        { name: 'twitter:title', content: app.name },
        { name: 'twitter:description', content: app.description },
    ],
})

const features = [
    {
        icon: '⚡',
        title: 'Vue 3 + Vite',
        desc: 'Instant HMR, lightning-fast builds, and script setup composition API out of the box.',
        tag: 'vue / vite',
    },
    {
        icon: '🔒',
        title: 'Authentication',
        desc: 'Full auth flow — login, register, email verification, and password reset via better-auth.',
        tag: 'better-auth',
    },
    {
        icon: '🛡️',
        title: 'Protected Routes',
        desc: 'Route guards with auth-required, admin-only, and unauthenticated-only access control.',
        tag: 'vue-router',
    },
    {
        icon: '🗄️',
        title: 'State Management',
        desc: 'Pinia stores with localStorage persistence and background session re-validation.',
        tag: 'pinia',
    },
    {
        icon: '🎨',
        title: 'Tailwind CSS 4',
        desc: 'Latest Tailwind with CSS variable theming for easy global style customization.',
        tag: 'tailwindcss',
    },
    {
        icon: '📄',
        title: 'Static Site Generation',
        desc: 'Pre-render every page at build time for instant loads and optimal SEO crawlability.',
        tag: 'vite-ssg',
    },
    {
        icon: '🔍',
        title: 'Per-route SEO',
        desc: 'Meta tags, Open Graph, and Twitter Cards managed individually per route.',
        tag: '@vueuse/head',
    },
    {
        icon: '🍪',
        title: 'Cookie Consent',
        desc: 'GDPR-ready consent banner with persistent opt-in state across sessions.',
        tag: 'built-in',
    },
    {
        icon: '📱',
        title: 'Phone Validation',
        desc: 'Country-aware phone number validation with dial code detection on registration.',
        tag: 'libphonenumber-js',
    },
]
</script>

<template>
    <main>

        <!-- Hero -->
        <section class="pt-20 pb-16 px-6 text-center">
            <div
                class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-8"
                style="background: var(--color-accent-dim); color: var(--color-accent); border: 1px solid rgba(99, 102, 241, 0.3);"
            >
                <span>✦</span> Production-ready Vue 3 starter
            </div>

            <h1 class="text-5xl sm:text-6xl font-bold tracking-tight mb-5 leading-[1.1]" style="color: var(--color-text);">
                Everything you need<br>
                <span style="background: linear-gradient(135deg, var(--color-accent) 0%, #a78bfa 60%, #ec4899 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                    to ship fast
                </span>
            </h1>

            <p class="text-base sm:text-lg max-w-lg mx-auto mb-10 leading-relaxed" style="color: var(--color-muted);">
                A batteries-included Vue 3 starter with auth, routing, state, SSG, SEO, and more —
                pre-configured and ready to extend.
            </p>

            <div class="flex items-center justify-center gap-3 flex-wrap">
                <RouterLink
                    :to="authStore.user ? '#profile' : '/auth'"
                    class="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium text-white transition-opacity hover:opacity-80"
                    style="background-color: var(--color-accent); box-shadow: 0 0 24px rgba(99, 102, 241, 0.35);"
                >
                    {{ authStore.user ? 'Profile' : 'Get started' }}
                    <span>→</span>
                </RouterLink>
                <RouterLink
                    to="/about"
                    class="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-colors hover:opacity-80"
                    style="color: var(--color-muted); border: 1px solid var(--color-border);"
                >
                    What's inside
                </RouterLink>
            </div>
        </section>


        <!-- Features grid -->
        <section class="max-w-5xl mx-auto px-6 pb-28">
            <p class="text-center text-xs font-medium uppercase tracking-widest mb-8" style="color: var(--color-muted);">
                Included in this template
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div
                    v-for="f in features"
                    :key="f.title"
                    class="group rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5"
                    style="background: var(--color-surface); border: 1px solid var(--color-border);"
                >
                    <div class="text-2xl mb-3 select-none">{{ f.icon }}</div>
                    <h3 class="font-semibold text-sm mb-1.5" style="color: var(--color-text);">{{ f.title }}</h3>
                    <p class="text-xs leading-relaxed mb-4" style="color: var(--color-muted);">{{ f.desc }}</p>
                    <span
                        class="inline-block px-2 py-0.5 rounded text-[11px] font-mono"
                        style="background: var(--color-accent-dim); color: var(--color-accent);"
                    >
                        {{ f.tag }}
                    </span>
                </div>
            </div>
        </section>

    </main>
</template>
