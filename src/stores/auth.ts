import { defineStore } from 'pinia'
import { authClient } from '@/lib/auth'

type User = typeof authClient.$Infer.Session.user

interface AuthState {
  user: User | null
  isFetched: boolean
}

export const useAuthStore = defineStore('auth', {
    state: (): AuthState => ({
        user: null,
        isFetched: false,
    }),

    actions: {
        async fetchSession(): Promise<void> {
            if (this.isFetched) return

            try {
                const timeout = new Promise<never>((_, reject) =>
                    setTimeout(() => reject(new Error('auth timeout')), 3000)
                )
                const { data } = await Promise.race([authClient.getSession(), timeout])
                this.user = data?.user ?? null
            } catch {
                this.user = null
            } finally {
                this.isFetched = true
            }
        },

        // Background re-validation — bypasses isFetched so it always hits the server
        async verifySession(): Promise<void> {
            try {
                const { data } = await authClient.getSession()
                this.user = data?.user ?? null
            } catch {
                this.user = null
            } finally {
                this.isFetched = true
            }
        },

        async logout(): Promise<void> {
            await authClient.signOut()
            this.user = null
            this.isFetched = true // avoid unnecessary refetch on next fetchSession call, since we know the session is now invalid
        },
    },

    getters: {
        isLoggedIn: (state): boolean => !!state.user,

        // Customize this check to match your user role field
        isAdmin: (state): boolean => state.user?.role === 'admin',
    },

    // Save 'user' to localStorage so it survives page reloads.
    // 'isFetched' is intentionally excluded so the session is always re-validated on reload.
    persist: {
        pick: ['user'],
    },
})
