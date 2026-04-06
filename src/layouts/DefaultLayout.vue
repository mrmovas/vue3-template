<script setup lang="ts">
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