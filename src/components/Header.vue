<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const dropdownOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

function handleClickOutside(e: MouseEvent) {
    if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) {
        dropdownOpen.value = false
    }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))

const userInitial = computed(() => {
    if (auth.user?.firstName) return auth.user.firstName[0].toUpperCase()
    if (auth.user?.email) return auth.user.email[0].toUpperCase()
    return '?'
})

const userName = computed(() => {
    if (auth.user?.firstName && auth.user?.lastName)
        return `${auth.user.firstName} ${auth.user.lastName}`
    if (auth.user?.firstName) return auth.user.firstName
    if (auth.user?.email) return auth.user.email
    return 'User'
})
</script>


<template>
    <header
        class="sticky top-0 z-50"
        style="background: rgba(7, 7, 15, 0.75); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-bottom: 1px solid var(--color-border);"
    >
        <nav class="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">

            <!-- Logo -->
            <RouterLink to="/" class="flex items-center gap-2.5 shrink-0">
                <div
                    class="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold select-none"
                    style="background: linear-gradient(135deg, var(--color-accent) 0%, #8b5cf6 100%);"
                >
                    V
                </div>
                <span class="text-sm font-semibold tracking-tight" style="color: var(--color-text);">Vue Template</span>
            </RouterLink>

            <!-- Nav links -->
            <div class="flex items-center gap-1">
                <RouterLink
                    to="/"
                    class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors hover:opacity-100"
                    style="color: var(--color-muted);"
                    exact-active-class="!text-white"
                >
                    Home
                </RouterLink>
                <RouterLink
                    to="/about"
                    class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors hover:opacity-100"
                    style="color: var(--color-muted);"
                    active-class="!text-white"
                >
                    About
                </RouterLink>
            </div>

            <!-- Right side -->
            <div class="flex items-center gap-3 shrink-0">

                <!-- Not logged in -->
                <RouterLink
                    v-if="!auth.isLoggedIn"
                    to="/auth"
                    class="px-4 py-1.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-80"
                    style="background-color: var(--color-accent);"
                >
                    Sign in
                </RouterLink>

                <!-- Logged in: avatar + dropdown -->
                <div v-else class="relative" ref="dropdownRef">
                    <button
                        @click.stop="dropdownOpen = !dropdownOpen"
                        class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-colors"
                        style="border: 1px solid var(--color-border); background: var(--color-surface);"
                    >
                        <div
                            class="w-6 h-6 rounded-full flex items-center justify-center text-white text-[11px] font-bold shrink-0 select-none"
                            style="background: linear-gradient(135deg, var(--color-accent) 0%, #8b5cf6 100%);"
                        >
                            {{ userInitial }}
                        </div>
                        <span class="text-sm max-w-28 truncate" style="color: var(--color-text);">{{ userName }}</span>
                        <svg
                            class="w-3 h-3 shrink-0 transition-transform duration-150"
                            :class="{ 'rotate-180': dropdownOpen }"
                            style="color: var(--color-muted);"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"
                        >
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>

                    <!-- Dropdown menu -->
                    <Transition
                        enter-active-class="transition-all duration-150 ease-out"
                        enter-from-class="opacity-0 translate-y-1 scale-95"
                        enter-to-class="opacity-100 translate-y-0 scale-100"
                        leave-active-class="transition-all duration-100 ease-in"
                        leave-from-class="opacity-100 translate-y-0 scale-100"
                        leave-to-class="opacity-0 translate-y-1 scale-95"
                    >
                        <div
                            v-if="dropdownOpen"
                            class="absolute right-0 mt-2 w-52 rounded-xl overflow-hidden text-sm"
                            style="background: var(--color-surface); border: 1px solid var(--color-border); box-shadow: 0 24px 48px rgba(0,0,0,0.5);"
                        >
                            <div class="px-4 py-3" style="border-bottom: 1px solid var(--color-border);">
                                <p class="text-xs font-medium truncate" style="color: var(--color-text);">{{ userName }}</p>
                                <p class="text-xs mt-0.5 truncate" style="color: var(--color-muted);">{{ auth.user?.email }}</p>
                            </div>
                            <button
                                @click="auth.logout(); dropdownOpen = false"
                                class="w-full text-left px-4 py-2.5 text-sm transition-colors hover:opacity-70"
                                style="color: var(--color-danger);"
                            >
                                Sign out
                            </button>
                        </div>
                    </Transition>
                </div>

            </div>
        </nav>
    </header>
</template>
