<script setup lang="ts">
    import { useAuthStore } from '@/stores/auth'

    const auth = useAuthStore()    

    function setLinkColor(event: MouseEvent, color: string): void {
        const target = event.currentTarget as HTMLElement | null;
        if (target) {
            target.style.color = color;
        }
    }
</script>


<template>
    <header>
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

            <RouterLink
                v-if="!auth.isLoggedIn"
                to="/auth"
                class="font-medium transition-colors"
                style="color: var(--color-muted);"
                @mouseenter="setLinkColor($event, 'var(--color-accent)')"
                @mouseleave="setLinkColor($event, 'var(--color-muted)')"
            >
                Login
            </RouterLink>
            <button
                v-else
                @click="auth.logout"
                class="font-medium transition-colors"
                style="color: var(--color-muted);"
                @mouseenter="setLinkColor($event, 'var(--color-accent)')"
                @mouseleave="setLinkColor($event, 'var(--color-muted)')"
            >
                Logout
            </button>
        </nav>
    </header>
</template>