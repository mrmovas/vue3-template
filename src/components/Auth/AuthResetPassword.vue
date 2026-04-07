<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { authClient } from '@/lib/auth'
import { isValidEmail, isValidPassword, passwordRequirements, } from '@/composables/validation';

const route = useRoute()
const router = useRouter()

const emit = defineEmits<{
    error: [message: string]
    success: [message: string]
}>()


// Forgot / Reset password
const email = ref('')
const newPassword = ref('')
const resetToken = ref((route.query.token as string) || '')
const loading   = ref(false)


async function handleForgotPassword() {
    emit('error', '')
    emit('success', '')
    loading.value = true
    try {
        const { error } = await authClient.requestPasswordReset({
            email: email.value,
            redirectTo: `${window.location.origin}/auth?tab=reset`,
        })
        if (error) emit('error', error.message || 'Failed to send reset email.')
        else {
            emit('success', 'If an account with that email exists, a reset link has been sent.')
            router.push({ query: { tab: 'login' } })
        }
    } finally {
        loading.value = false
    }
}


async function handleResetPassword() {
    emit('error', '')
    emit('success', '')
    loading.value = true
    try {
        const { error } = await authClient.resetPassword({
            newPassword: newPassword.value,
            token: resetToken.value,
        })
        if (error) emit('error', error.message || 'Failed to reset password.')
        else {
            emit('success', 'Password reset successfully.')
            router.push({ query: { tab: 'login' } })
        }
    } finally {
        loading.value = false
    }
}
</script>




<template>
    <div v-if="!resetToken">
        <h2 class="text-xl font-bold mb-2">Reset password</h2>
        <p class="text-sm mb-6" style="color: var(--color-muted);">Enter your email and we'll send you a reset link.</p>
        <form class="flex flex-col gap-4" @submit.prevent="handleForgotPassword">
            <div class="flex flex-col gap-1">
                <label class="text-xs" style="color: var(--color-muted);">Email</label>
                <input
                    v-model="email"
                    type="email"
                    required
                    autocomplete="email"
                    placeholder="you@example.com"
                    class="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors"
                    style="background-color: var(--color-bg); border: 1px solid var(--color-border);"
                    @focus="($event.target as HTMLElement).style.borderColor = 'var(--color-accent)'"
                    @blur="($event.target as HTMLElement).style.borderColor = 'var(--color-border)'"
                />
            </div>
            <button
                type="submit"
                :disabled="loading || !isValidEmail(email)"
                class="w-full rounded-lg py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 mt-1"
                style="background-color: var(--color-accent);"
            >
                {{ loading ? 'Sending…' : 'Send reset link' }}
            </button>
        </form>
        <p class="text-center text-xs mt-6" style="color: var(--color-muted);">
            Remembered it?
            <button class="hover:underline ml-1" style="color: var(--color-accent);" @click="$router.push({ query: { tab: 'login' } })">Sign in</button>
        </p>
    </div>



    <div v-else-if="!!resetToken">
        <h2 class="text-xl font-bold mb-2">New password</h2>
        <p class="text-sm mb-6" style="color: var(--color-muted);">Choose a new password for your account.</p>
        <form class="flex flex-col gap-4" @submit.prevent="handleResetPassword">
            <div class="flex flex-col gap-1">
                <label class="text-xs" style="color: var(--color-muted);">New password</label>
                <input
                    v-model="newPassword"
                    type="password"
                    required
                    autocomplete="new-password"
                    placeholder="••••••••"
                    class="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors"
                    style="background-color: var(--color-bg); border: 1px solid var(--color-border);"
                    @focus="($event.target as HTMLElement).style.borderColor = 'var(--color-accent)'"
                    @blur="($event.target as HTMLElement).style.borderColor = 'var(--color-border)'"
                />
            </div>
            <div v-if="newPassword && !isValidPassword(newPassword)" class="text-[var(--color-danger)] text-[13px]">
                <p>Password must meet the following requirements:</p>
                <ul class="list-disc list-inside">
                    <li v-for="(req, index) in passwordRequirements(newPassword)" :key="index">{{ req }}</li>
                </ul>
            </div>
            <button
                type="submit"
                :disabled="loading || !resetToken || !isValidPassword(newPassword)"
                class="w-full rounded-lg py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 mt-1"
                style="background-color: var(--color-accent);"
            >
                {{ loading ? 'Updating…' : 'Update password' }}
            </button>
        </form>
    </div>
</template>