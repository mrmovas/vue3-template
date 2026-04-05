import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vitePrerender from 'vite-plugin-prerender'


// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        vitePrerender({
            // List every route you want prerendered
            routes: ['/', '/about'],
        }),
    ],
})
