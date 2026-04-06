import { defineStore } from 'pinia'
import { authClient } from '../lib/auth'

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
            // Only fetch once per app lifecycle
            if (this.isFetched) return

            const { data } = await authClient.getSession()
            this.user = data?.user ?? null
            this.isFetched = true
        },

        async logout(): Promise<void> {
            await authClient.signOut()
            this.user = null
            this.isFetched = false
        },
    },

    getters: {
        isLoggedIn: (state): boolean => !!state.user,
    },
})
