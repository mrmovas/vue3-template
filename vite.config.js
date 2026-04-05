import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { vitePrerenderPlugin } from 'vite-prerender-plugin'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        tailwindcss(),
        vitePrerenderPlugin({
            // List every route you want prerendered
            routes: ['/', '/about'],
        }),
    ],
    ssgOptions: {
        script: 'async',
    },
})
