import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import path from 'path'

export default defineConfig({
    plugins: [
        react() as any,
        federation({
            name: 'creatorDashboard',
            filename: 'remoteEntry.js',
            exposes: {
                './App': './src/App.tsx'
            },
            shared: [
                'react',
                'react-dom',
                'react-router-dom',
                '@reduxjs/toolkit',
                'react-redux'
            ]
        }) as any
    ],
    resolve: {
        alias: {
            '@shared': path.resolve(__dirname, '../../shared'),
            '@creator': path.resolve(__dirname, './src'),
        },
    },
    server: {
        port: 3012,
        cors: true,
        proxy: {
            '/api': {
                target: 'http://localhost:8000',
                changeOrigin: true,
            },
        },
    },
    build: {
        target: 'esnext',
        minify: false,
        cssCodeSplit: false,
        outDir: 'dist',
        sourcemap: true,
    },
})