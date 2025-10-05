import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import path from 'path'

export default defineConfig({
    plugins: [
        react() as any,
        federation({
            name: 'customerApp',
            filename: 'remoteEntry.js',
            exposes: {
                './App': './src/App.tsx',
                './RecipeCard': './src/components/RecipeCard.tsx'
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
            '@customer': path.resolve(__dirname, './src'),
        },
    },
    server: {
        port: 3011,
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