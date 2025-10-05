import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@shared': './shared',
            '@customer': './apps/customer-app/src',
            '@creator': './apps/creator-dashboard/src',
            '@admin': './apps/admin-panel/src',
            '@backend': './backend',
        },
    },
    server: {
        port: 3000,
        proxy: {
            '/api': {
                target: 'http://localhost:8000',
                changeOrigin: true,
            },
        },
    },
    build: {
        outDir: 'dist',
        sourcemap: true,
    },
})