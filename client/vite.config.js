import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:2026',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://127.0.0.1:2026',
        changeOrigin: true,
      },
    },
  },
})
