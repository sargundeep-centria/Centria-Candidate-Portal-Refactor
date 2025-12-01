import path from 'path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import envCompatible from 'vite-plugin-env-compatible'
import { createHtmlPlugin } from 'vite-plugin-html'

const ENV_PREFIX = ['REACT_APP_', 'CANDIDATE_']

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, 'env', ENV_PREFIX)

    return {
        plugins: [
            react(),
            envCompatible({ prefix: 'REACT_APP_' }),
            createHtmlPlugin({
                inject: {
                    data: {
                        env: {
                            NODE_ENV: process.env.NODE_ENV,
                            REACT_APP_CLIENT_TOKEN: process.env.REACT_APP_CLIENT_TOKEN,
                            REACT_APP_ENV: process.env.REACT_APP_ENV
                        }
                    }
                },
                minify: true
            })
        ],
        build: {
            outDir: 'build',
            // Optimize chunk sizes
            chunkSizeWarningLimit: 1000,
            rollupOptions: {
                output: {
                    manualChunks: {
                        // Split vendor code
                        'vendor-react': ['react', 'react-dom', 'react-router'],
                        'vendor-mui': ['@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled'],
                        'vendor-redux': ['@reduxjs/toolkit', 'react-redux', 'redux-persist'],
                    },
                    // Optimize asset names
                    assetFileNames: (assetInfo) => {
                        const name = assetInfo.name || 'asset'
                        const info = name.split('.')
                        const ext = info[info.length - 1]
                        if (/png|jpe?g|svg|gif|tiff|bmp|ico|webp/i.test(ext)) {
                            return `assets/images/[name]-[hash][extname]`
                        } else if (/woff2?|ttf|otf|eot/i.test(ext)) {
                            return `assets/fonts/[name]-[hash][extname]`
                        }
                        return `assets/[name]-[hash][extname]`
                    },
                    chunkFileNames: 'assets/js/[name]-[hash].js',
                    entryFileNames: 'assets/js/[name]-[hash].js',
                }
            },
            // Minification settings
            minify: 'terser',
            terserOptions: {
                compress: {
                    drop_console: true, // Remove console.logs in production
                    drop_debugger: true,
                    pure_funcs: ['console.log', 'console.info', 'console.debug'],
                },
            },
            // Enable CSS code splitting
            cssCodeSplit: true,
            // Source maps only in dev
            sourcemap: mode === 'development',
        },
        // Asset optimization
        assetsInclude: ['**/*.png', '**/*.jpg', '**/*.jpeg', '**/*.svg', '**/*.webp'],
        test: {
            globals: true,
            environment: 'jsdom',
            setupFiles: ['./src/setupTests.js']
        },
        resolve: {
            alias: {
                '@components': path.resolve(__dirname, 'src/components'),
                '@pages': path.resolve(__dirname, 'src/pages'),
                '@hooks': path.resolve(__dirname, 'src/hooks'),
                '@api': path.resolve(__dirname, 'src/api'),
                '@store': path.resolve(__dirname, 'src/store'),
                '@types': path.resolve(__dirname, 'src/types'),
                '@utils': path.resolve(__dirname, 'src/utils'),
                '@styles': path.resolve(__dirname, 'src/styles'),
                '@assets': path.resolve(__dirname, 'src/assets'),
                '@shared': path.resolve(__dirname, 'src/shared'),
                '~': path.resolve(__dirname, 'src')
            }
        },
        server: {
            port: 3000,
            open: env.SERVER_OPEN_BROWSER === 'true'
        },
        envPrefix: ['REACT_APP_', 'CANDIDATE_']
    }
})
