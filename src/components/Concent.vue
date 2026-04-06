<script setup lang="ts">
import { useConsentStore } from '../stores/consent'
const consent = useConsentStore()
</script>

<template>
    <div v-if="!consent.accepted" class="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white p-6 rounded-lg shadow-lg max-w-md">
        <p class="mb-4">This site uses cookies for basic functionality.</p>
        <button @click="consent.accept" class="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition">
            I understand
        </button>
    </div>
</template>