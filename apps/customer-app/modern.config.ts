import { defineConfig } from '@modern-js/app-tools'

export default defineConfig({
    runtime: {
        router: true,
        state: true,
    },
    plugins: [],
    server: {
        ssr: true,
        port: 3011
    },
    source: {
        entries: {
            app: './src/main.tsx'
        }
    }
})