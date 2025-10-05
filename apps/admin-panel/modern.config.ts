import { defineConfig } from '@modern-js/app-tools'
import { statePlugin } from '@modern-js/plugin-state'

export default defineConfig({
    runtime: {
        router: true,
    },
    plugins: [
        statePlugin(),
    ],
    server: {
        ssr: false, // Admin panel doesn't need SSR
        port: 3001
    },
    source: {
        entries: {
            app: './src/main.tsx'
        }
    }
})