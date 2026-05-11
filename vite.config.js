import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Split vendor chunk from app code for better long-term caching
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          flags: ['react-country-flag'],
        },
      },
    },
    // Enable minification optimizations
    target: 'es2020',
    // Warn if any individual chunk exceeds 400 KB
    chunkSizeWarningLimit: 400,
  },
})
