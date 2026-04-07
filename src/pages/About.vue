<script setup lang="ts">
import { useHead } from '@vueuse/head'

const description = 'Learn more about this Vue 3 starter template — what it includes, how it\'s structured, and how to get started.'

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

const stack = [
    { name: 'Vue 3', role: 'UI framework', note: 'Composition API + script setup' },
    { name: 'Vite', role: 'Build tool', note: 'Instant HMR in dev, optimized prod bundles' },
    { name: 'vite-ssg', role: 'Static site gen', note: 'Pre-renders all routes at build time' },
    { name: 'Vue Router 4', role: 'Routing', note: 'Route guards, meta flags, lazy loading' },
    { name: 'Pinia', role: 'State management', note: 'Persisted auth store + consent store' },
    { name: 'better-auth', role: 'Authentication', note: 'Session, email verification, password reset' },
    { name: 'Tailwind CSS 4', role: 'Styling', note: 'Utility-first + CSS variable theme layer' },
    { name: '@vueuse/head', role: 'SEO', note: 'Per-route meta, OG, and Twitter cards' },
    { name: 'libphonenumber-js', role: 'Validation', note: 'Country-aware phone number validation' },
    { name: 'TypeScript', role: 'Types', note: 'Full type coverage across components and stores' },
]
</script>

<template>
    <main class="max-w-4xl mx-auto px-6 py-16">

        <!-- Header -->
        <div class="mb-14">
            <div
                class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-6"
                style="background: var(--color-accent-dim); color: var(--color-accent); border: 1px solid rgba(99, 102, 241, 0.3);"
            >
                ✦ Open source template
            </div>
            <h1 class="text-4xl sm:text-5xl font-bold tracking-tight mb-4" style="color: var(--color-text);">
                About this template
            </h1>
            <p class="text-base leading-relaxed max-w-2xl" style="color: var(--color-muted);">
                A minimal but complete Vue 3 starter for building real products. Every piece of
                infrastructure you'd typically spend days wiring up is already here, typed, and
                working — so you can focus on what makes your app unique.
            </p>
        </div>


        <!-- Quick start -->
        <section class="mb-14">
            <h2 class="text-lg font-semibold mb-4" style="color: var(--color-text);">Quick start</h2>
            <div class="rounded-xl overflow-hidden" style="border: 1px solid var(--color-border);">
                <!-- Terminal bar -->
                <div class="flex items-center gap-1.5 px-4 py-3" style="background: var(--color-surface); border-bottom: 1px solid var(--color-border);">
                    <div class="w-3 h-3 rounded-full" style="background: #ff5f57;"></div>
                    <div class="w-3 h-3 rounded-full" style="background: #ffbd2e;"></div>
                    <div class="w-3 h-3 rounded-full" style="background: #28c840;"></div>
                    <span class="ml-2 text-xs" style="color: var(--color-muted);">terminal</span>
                </div>
                <!-- Commands -->
                <div class="px-5 py-4 space-y-1.5 text-sm font-mono" style="background: #050509;">
                    <p>
                        <span style="color: var(--color-muted);">$ </span>
                        <span style="color: var(--color-text);">git clone https://github.com/mrmovas/Vue3-BetterAuth-Template</span>
                    </p>
                    <p>
                        <span style="color: var(--color-muted);">$ </span>
                        <span style="color: var(--color-text);">cd Vue3-BetterAuth-Template</span>
                    </p>
                    <p>
                        <span style="color: var(--color-muted);">$ </span>
                        <span style="color: var(--color-text);">npm install</span>
                    </p>
                    <p>
                        <span style="color: var(--color-muted);">$ </span>
                        <span style="color: var(--color-text);">npm run dev</span>
                    </p>
                    <p class="pt-1" style="color: var(--color-ok);">✓ &nbsp;VITE v6 ready in 312ms → http://localhost:5173/</p>
                </div>
            </div>
        </section>


        <!-- Tech stack -->
        <section class="mb-14">
            <h2 class="text-lg font-semibold mb-4" style="color: var(--color-text);">Tech stack</h2>
            <div class="rounded-xl overflow-hidden" style="border: 1px solid var(--color-border);">
                <div
                    v-for="(item, i) in stack"
                    :key="item.name"
                    class="flex items-start gap-4 px-5 py-3.5 text-sm"
                    :style="i < stack.length - 1 ? 'border-bottom: 1px solid var(--color-border);' : ''"
                    style="background: var(--color-surface);"
                >
                    <span class="w-36 shrink-0 font-medium" style="color: var(--color-text);">{{ item.name }}</span>
                    <span class="w-36 shrink-0 text-xs" style="color: var(--color-accent);">{{ item.role }}</span>
                    <span class="text-xs leading-relaxed" style="color: var(--color-muted);">{{ item.note }}</span>
                </div>
            </div>
        </section>


        <!-- Design decisions -->
        <section>
            <h2 class="text-lg font-semibold mb-4" style="color: var(--color-text);">Design decisions</h2>
            <div class="space-y-3">
                <div
                    v-for="note in [
                        { title: 'Session is always re-validated on route change', body: 'The auth store persists the user to localStorage, but isFetched is never persisted. On every page reload the guard re-fetches the session from the server to detect token expiry.' },
                        { title: 'Admin pages return 404, not 403', body: 'Redirecting unauthorized users to a 404 hides whether a route even exists, preventing enumeration of admin-only paths.' },
                        { title: 'Background verification on public routes', body: 'Even on public pages, logged-in users get a silent session re-validation so stale sessions are caught without blocking navigation.' },
                        { title: 'CSS variables for theming', body: 'Colors live in --color-* CSS variables in style.css. Swap the values there and every component, including the auth forms, updates automatically.' },
                    ]"
                    :key="note.title"
                    class="rounded-xl p-5"
                    style="background: var(--color-surface); border: 1px solid var(--color-border);"
                >
                    <p class="text-sm font-medium mb-1" style="color: var(--color-text);">{{ note.title }}</p>
                    <p class="text-xs leading-relaxed" style="color: var(--color-muted);">{{ note.body }}</p>
                </div>
            </div>
        </section>

    </main>
</template>
