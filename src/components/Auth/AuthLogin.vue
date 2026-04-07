<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { authClient } from '@/lib/auth'
import { useAuthStore } from '@/stores/auth'
import { isValidEmail } from '@/composables/validation';

const router = useRouter()
const auth = useAuthStore()

const emit = defineEmits<{
    error: [message: string]
    success: [message: string]
}>()

const email    = ref('')
const password = ref('')
const rememberMe = ref(false)
const loading  = ref(false)
const showResendVerificationButton = ref(false)
const isResendCooldown = ref(false)
const resendCountdown = ref(0)


async function handleLogin() {
    emit('error', '')
    emit('success', '')
    loading.value = true
    try {
        const result = await authClient.signIn.email({
            email: email.value,
            password: password.value,
            rememberMe: rememberMe.value,
        })
        if (result.error) {
            emit('error', result.error.message || 'Login failed.')
            if (result.error.message?.includes('Email not verified')) {
                showResendVerificationButton.value = true
            }
        }
        else {
            emit('success', 'Login successful.')
            await auth.verifySession() // Update auth store
            router.push('/')
        }
    } finally {
        loading.value = false
    }
}

const handleResendVerificationEmail = async () => {
    if (isResendCooldown.value) return

    const result = await authClient.sendVerificationEmail({
        email: email.value,
        callbackURL: `${window.location.origin}/auth?emailVerified=true`
    });

    if(result.error) {
        emit('error', result.error.message || 'Failed to resend verification email.')
    }

    // Start cooldown regardless of result to prevent spam
    isResendCooldown.value = true
    resendCountdown.value = 30

    const timer = setInterval(() => {
        resendCountdown.value--
        if (resendCountdown.value <= 0) {
            isResendCooldown.value = false
            clearInterval(timer)
        }
    }, 1000)
}
</script>




<template>
    <div v-if="showResendVerificationButton" class="flex flex-col gap-2 p-3 rounded-lg" style="background-color: var(--color-bg); border: 1px solid var(--color-border);">
        <p class="text-sm" style="color: var(--color-muted);">
            Please verify your email to continue.
        </p>
        <button
            type="button"
            :disabled="isResendCooldown"
            class="text-xs hover:underline disabled:cursor-not-allowed disabled:opacity-50 text-left"
            style="color: var(--color-accent);"
            @click="handleResendVerificationEmail"
        >
            {{ isResendCooldown ? `Resend in ${resendCountdown}s` : 'Resend verification email' }}
        </button>
    </div>

    <h2 class="text-xl font-bold mb-6">Sign in</h2>
    <form class="flex flex-col gap-4" @submit.prevent="handleLogin">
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
            <p v-if="email && !isValidEmail(email)" class="text-[var(--color-danger)] text-[13px]">
                Please enter a valid email address
            </p>
        </div>
        <div class="flex flex-col gap-1">
            <label class="text-xs" style="color: var(--color-muted);">Password</label>
            <input
                v-model="password"
                type="password"
                required
                autocomplete="current-password"
                placeholder="••••••••"
                class="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors"
                style="background-color: var(--color-bg); border: 1px solid var(--color-border);"
                @focus="($event.target as HTMLElement).style.borderColor = 'var(--color-accent)'"
                @blur="($event.target as HTMLElement).style.borderColor = 'var(--color-border)'"
            />
            <p v-if="password && password.length < 8" class="text-[var(--color-danger)] text-[13px]">
                Password must be at least 8 characters.
            </p>
        </div>
        <div>
            <label class="inline-flex items-center gap-2 text-sm cursor-pointer p-2 rounded-lg" style="color: var(--color-muted); border: 1px solid var(--color-border);">
                <input 
                    type="checkbox" 
                    v-model="rememberMe" 
                    class="w-4 h-4 rounded accent-[var(--color-accent)] cursor-pointer hover:opacity-80 transition-opacity"
                >
                Remember me
            </label>
        </div>
        <div class="text-right">
            <button type="button" class="text-xs hover:underline" style="color: var(--color-accent);" @click="$router.push({ query: { tab: 'reset' } })">
                Forgot password?
            </button>
        </div>
        <button
            type="submit"
            :disabled="loading || !isValidEmail(email) || password.length < 8"
            class="w-full rounded-lg py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 mt-1"
            style="background-color: var(--color-accent);"
        >
            {{ loading ? 'Signing in…' : 'Sign in' }}
        </button>
    </form>
    <p class="text-center text-xs mt-6" style="color: var(--color-muted);">
        No account?
        <button class="hover:underline ml-1" style="color: var(--color-accent);" @click="$router.push({ query: { tab: 'register' } })">
            Create one
        </button>
    </p>
</template>