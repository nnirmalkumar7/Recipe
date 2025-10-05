/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: [],
        include: [
            '**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
            '!**/node_modules/**',
            '!**/dist/**',
            '!**/*.enhanced.test.*',
            '!**/e2e/**',
            '!**/src/test/e2e/**'
        ],
        exclude: [
            'node_modules',
            'dist',
            '.idea',
            '.git',
            '.cache',
            '**/node_modules/**',
            '**/dist/**',
            '**/*.enhanced.test.*',
            '**/e2e/**',
            'src/test/e2e/**',
            '**/*.e2e.*',
            '**/*.playwright.*'
        ],
        coverage: {
            provider: 'istanbul',
            reporter: ['text', 'json', 'html', 'lcov', 'json-summary', 'clover'],
            reportsDirectory: './src/test/coverage',
            exclude: [
                'node_modules/',
                '**/*.d.ts',
                'dist/',
                'build/',
                '**/*.config.{js,ts}',
                '**/*.enhanced.test.*',
                'src/test/',
                '**/__tests__/**',
                '**/test/**',
                '**/*.test.{js,ts,jsx,tsx}',
                '**/*.spec.{js,ts,jsx,tsx}',
                '**/coverage/**',
                'src/test/coverage/**',
                '**/.vscode/**',
                '**/.git/**',
                '**/README.md',
                '**/package.json',
                '**/tsconfig.json',
                '**/vite.config.ts',
                '**/vitest.config.ts'
            ],
            include: [
                'apps/*/src/**/*.{js,ts,jsx,tsx}',
                'shared/**/*.{js,ts,jsx,tsx}',
                'backend/**/*.{js,ts}'
            ],
            all: true,
            thresholds: {
                lines: 10,
                functions: 10,
                branches: 5,
                statements: 10
            }
        },
        testTimeout: 10000,
        hookTimeout: 10000,
    },
    resolve: {
        alias: {
            '@shared': path.resolve(__dirname, './shared'),
            '@customer': path.resolve(__dirname, './apps/customer-app/src'),
            '@creator': path.resolve(__dirname, './apps/creator-dashboard/src'),
            '@admin': path.resolve(__dirname, './apps/admin-panel/src'),
            '@home': path.resolve(__dirname, './apps/home/src'),
            '@backend': path.resolve(__dirname, './backend'),
        },
    },
})