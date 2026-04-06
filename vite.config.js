import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { vitePrerenderPlugin } from 'vite-prerender-plugin'
import tailwindcss from '@tailwindcss/vite'
import vueDevTools from 'vite-plugin-vue-devtools'


// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        tailwindcss(),
        vitePrerenderPlugin({
            // List every route you want prerendered
            routes: ['/', '/about'],
        }),
        vueDevTools(),
    ],
    ssgOptions: {
        script: 'async',
    },
})
