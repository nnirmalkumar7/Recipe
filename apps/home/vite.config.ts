import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react() as any,
        federation({
            name: 'home',
            remotes: {
                customerApp: 'http://localhost:3011/assets/remoteEntry.js',
                creatorDashboard: 'http://localhost:3012/assets/remoteEntry.js',
                adminPanel: 'http://localhost:3001/assets/remoteEntry.js'
            },
            shared: [
                'react',
                'react-dom',
                'react-router-dom'
            ]
        }) as any
    ],
    build: {
        target: 'esnext',
        minify: false,
        cssCodeSplit: false
    },
    server: {
        port: 3010,
        cors: true,
        host: 'localhost'
    },
    preview: {
        port: 3010,
        host: 'localhost'
    }
})