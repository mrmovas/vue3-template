import { defineStore } from 'pinia'

export const useConsentStore = defineStore('consent', {
    state: () => ({
        accepted: false,
    }),

    actions: {
        accept() {
            this.accepted = true
        },
        revoke() {
            this.accepted = false
        },
    },

    persist: true, // saves to localStorage automatically
})