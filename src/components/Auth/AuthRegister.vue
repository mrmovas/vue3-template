<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { authClient } from '@/lib/auth'
import { isValidEmail, isValidPassword, passwordRequirements, isPhoneValid } from '@/composables/validation';
import { getCountries, getCountryCallingCode } from 'libphonenumber-js'
import type { CountryCode } from 'libphonenumber-js'

const emit = defineEmits<{
    error: [message: string]
    success: [message: string]
}>()

const router = useRouter()

// Register
const registerFirstName = ref('')
const registerLastName  = ref('')
const registerEmail     = ref('')
const registerPassword  = ref('')
const registerCountry   = ref<CountryCode>('GR')
const registerPhone     = ref('')
const registerLoading   = ref(false)

const countries = getCountries()
    .map(code => ({
        code,
        name: new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code,
        dial: `+${getCountryCallingCode(code)}`,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))

const countryDial = computed(() => `+${getCountryCallingCode(registerCountry.value)}`)
const phoneValid  = computed(() => isPhoneValid(registerCountry.value, registerPhone.value))


async function handleRegister() {
    emit('error', '')
    emit('success', '')
    registerLoading.value = true
    try {
        const result = await authClient.signUp.email({
            email: registerEmail.value,
            password: registerPassword.value,
            name: `${registerFirstName.value} ${registerLastName.value}`.trim(),
            firstName: registerFirstName.value,
            lastName: registerLastName.value,
            phoneNumber: registerPhone.value,
            country: registerCountry.value,
            callbackURL: `${window.location.origin}/auth?tab=login`
        })
        if (result.error) emit('error', result.error.message || 'Registration failed.')
        else {
            emit('success', 'Account created. Please check your email to verify.')
            router.push({ query: { tab: 'login' } })
        }
    } finally {
        registerLoading.value = false
    }
}
</script>




<template>
    <h2 class="text-xl font-bold mb-6">Create account</h2>
    <form class="flex flex-col gap-4" @submit.prevent="handleRegister">
        <div class="grid grid-cols-2 gap-3">
            <div class="flex flex-col gap-1">
                <label class="text-xs" style="color: var(--color-muted);">First name</label>
                <input
                    v-model="registerFirstName"
                    type="text"
                    required
                    autocomplete="given-name"
                    placeholder="Jane"
                    class="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors"
                    style="background-color: var(--color-bg); border: 1px solid var(--color-border);"
                    @focus="($event.target as HTMLElement).style.borderColor = 'var(--color-accent)'"
                    @blur="($event.target as HTMLElement).style.borderColor = 'var(--color-border)'"
                />
            </div>
            <div class="flex flex-col gap-1">
                <label class="text-xs" style="color: var(--color-muted);">Last name</label>
                <input
                    v-model="registerLastName"
                    type="text"
                    required
                    autocomplete="family-name"
                    placeholder="Doe"
                    class="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors"
                    style="background-color: var(--color-bg); border: 1px solid var(--color-border);"
                    @focus="($event.target as HTMLElement).style.borderColor = 'var(--color-accent)'"
                    @blur="($event.target as HTMLElement).style.borderColor = 'var(--color-border)'"
                />
            </div>
        </div>
        <div class="flex flex-col gap-1">
            <label class="text-xs" style="color: var(--color-muted);">Email</label>
            <input
                v-model="registerEmail"
                type="email"
                required
                autocomplete="email"
                placeholder="you@example.com"
                class="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors"
                style="background-color: var(--color-bg); border: 1px solid var(--color-border);"
                @focus="($event.target as HTMLElement).style.borderColor = 'var(--color-accent)'"
                @blur="($event.target as HTMLElement).style.borderColor = 'var(--color-border)'"
            />
            <p v-if="registerEmail && !isValidEmail(registerEmail)" class="text-[var(--color-danger)] text-[13px]">
                Please enter a valid email address
            </p>
        </div>
        <div class="flex flex-col gap-1">
            <label class="text-xs" style="color: var(--color-muted);">Password</label>
            <input
                v-model="registerPassword"
                type="password"
                required
                autocomplete="new-password"
                placeholder="••••••••"
                class="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors"
                style="background-color: var(--color-bg); border: 1px solid var(--color-border);"
                @focus="($event.target as HTMLElement).style.borderColor = 'var(--color-accent)'"
                @blur="($event.target as HTMLElement).style.borderColor = 'var(--color-border)'"
            />
            <div v-if="registerPassword && !isValidPassword(registerPassword)" class="text-[var(--color-danger)] text-[13px]">
                <p>Password must meet the following requirements:</p>
                <ul class="list-disc list-inside">
                    <li v-for="(req, index) in passwordRequirements(registerPassword)" :key="index">{{ req }}</li>
                </ul>
            </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
            <div class="flex flex-col gap-1">
                <label class="text-xs" style="color: var(--color-muted);">Country</label>
                <select
                    v-model="registerCountry"
                    class="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors"
                    style="background-color: var(--color-bg); border: 1px solid var(--color-border);"
                    @focus="($event.target as HTMLElement).style.borderColor = 'var(--color-accent)'"
                    @blur="($event.target as HTMLElement).style.borderColor = 'var(--color-border)'"
                >
                    <option v-for="c in countries" :key="c.code" :value="c.code">
                        {{ c.name }} {{ String.fromCodePoint(...[...c.code].map(x => 0x1F1A5 + x.charCodeAt(0))) }} ({{ c.dial }})
                    </option>
                </select>
            </div>
            <div class="flex flex-col gap-1">
                <label class="text-xs" style="color: var(--color-muted);">Phone number</label>
                <input
                    v-model="registerPhone"
                    type="tel"
                    autocomplete="tel"
                    :placeholder="countryDial + ' ...' "
                    class="w-full rounded-lg px-3 py-2 text-sm outline-none transition-colors"
                    style="background-color: var(--color-bg); border: 1px solid var(--color-border);"
                    @focus="($event.target as HTMLElement).style.borderColor = 'var(--color-accent)'"
                    @blur="($event.target as HTMLElement).style.borderColor = 'var(--color-border)'"
                />
            </div>
        </div>
        <p v-if="registerPhone && !phoneValid" class="text-[var(--color-danger)] text-[13px]">
            Please enter a valid phone number for the selected country
        </p>
        <button
            type="submit"
            :disabled="!isValidEmail(registerEmail) || !isValidPassword(registerPassword) || !phoneValid || registerLoading"
            class="w-full rounded-lg py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 mt-1"
            style="background-color: var(--color-accent);"
        >
            {{ registerLoading ? 'Creating account…' : 'Create account' }}
        </button>
    </form>
    <p class="text-center text-xs mt-6" style="color: var(--color-muted);">
        Already have an account?
        <button class="hover:underline ml-1" style="color: var(--color-accent);" @click="$router.push({ query: { tab: 'login' } })">Sign in</button>
    </p>
</template>