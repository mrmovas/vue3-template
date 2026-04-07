<script setup lang="ts">
import { useConsentStore } from '@/stores/consent'
const consent = useConsentStore()
</script>

<template>
    <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-4"
    >
        <div
            v-if="!consent.accepted"
            class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-5 py-4 rounded-2xl"
            style="background: var(--color-surface); border: 1px solid var(--color-border); box-shadow: 0 24px 48px rgba(0,0,0,0.5);"
        >
            <p class="text-sm mb-3 leading-relaxed" style="color: var(--color-muted);">
                This site uses cookies for basic functionality.
            </p>
            <button
                @click="consent.accept"
                class="w-full py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-80"
                style="background-color: var(--color-accent);"
            >
                I understand
            </button>
        </div>
    </Transition>
</template>
