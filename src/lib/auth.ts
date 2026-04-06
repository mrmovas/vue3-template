import { createAuthClient } from 'better-auth/vue'
import { inferAdditionalFields } from 'better-auth/client/plugins'
import config from '@/config/app'

export const authClient = createAuthClient({
    baseURL: config.auth.baseURL,

    plugins: [
        inferAdditionalFields({
            user: {
                firstName: { type: "string", input: true },
                lastName: { type: "string", input: true },
                country: { type: "string", input: true },
                phoneNumber: { type: "string", input: true },
                role: { type: ["user", "admin"], input: false },
            }
        })
    ]
})