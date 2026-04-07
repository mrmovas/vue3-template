<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// COMPONENTS
import AuthLogin from '@/components/Auth/AuthLogin.vue'
import AuthRegister from '@/components/Auth/AuthRegister.vue'
import AuthResetPassword from '@/components/Auth/AuthResetPassword.vue'


const route = useRoute()
const router = useRouter()


type AuthMode = 'login' | 'register' | 'reset'
const validModes: AuthMode[] = ['login', 'register', 'reset']
const authMode = ref<AuthMode>('login')
const errorMessage = ref('')
const successMessage = ref('')



const setAuthMode = (mode: unknown) => {
    if (validModes.includes(mode as AuthMode)) {
        authMode.value = mode as AuthMode
    } else {
        authMode.value = 'login'
    }
}

setAuthMode(route.query.tab)

watch(() => route.query.tab, (newTab) => {
    setAuthMode(newTab)
})



onMounted(() => {
    if (route.query.passwordChanged === 'true') {
        successMessage.value = 'Password changed successfully. Please log in.'
        router.push({ query: { tab: 'login' } })
    }
    else if (route.query.emailVerified === 'true') {
        successMessage.value = 'Email verified successfully. Please log in.'
        router.push({ query: { tab: 'login' } })
    }
})
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-8">
    <div class="rounded-xl p-10 w-full max-w-md" style="background: var(--color-surface); border: 1px solid var(--color-border);">

        <!-- Alert Boxes -->
        <div v-if="errorMessage" class="mb-4 px-4 py-3 rounded-lg text-sm border" style="color: var(--color-danger); border-color: var(--color-danger); background-color: color-mix(in srgb, var(--color-danger) 8%, transparent);">
            {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="mb-4 px-4 py-3 rounded-lg text-sm border" style="color: var(--color-ok); border-color: var(--color-ok); background-color: color-mix(in srgb, var(--color-ok) 8%, transparent);">
            {{ successMessage }}
        </div>


        <AuthLogin
            v-if="authMode === 'login'"
            @error="errorMessage = $event"
            @success="successMessage = $event"
        />
        <AuthRegister
            v-else-if="authMode === 'register'"
            @error="errorMessage = $event"
            @success="successMessage = $event"
        />
        <AuthResetPassword
            v-else-if="authMode === 'reset'"
            @error="errorMessage = $event"
            @success="successMessage = $event"
        />


        <RouterLink
            to="/"
            class="inline-flex items-center gap-1 mt-6 text-[13px] underline underline-offset-2 transition-opacity hover:opacity-60"
            style="color: var(--color-muted);"
        >
            ← Back to home
        </RouterLink>

    </div>
  </div>
</template>