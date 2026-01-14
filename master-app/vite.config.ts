import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    strictPort: true,
    proxy: {
      '/lks2': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/y5': {
        target: 'http://localhost:3002',
        changeOrigin: true,
      },
      '/y6-original': {
        target: 'http://localhost:3003',
        changeOrigin: true,
      },
      '/y6-v2': {
        target: 'http://localhost:3004',
        changeOrigin: true,
      },
      '/data-defense': {
        target: 'http://localhost:3005',
        changeOrigin: true,
      },
      '/engagement-engineer': {
        target: 'http://localhost:3006',
        changeOrigin: true,
      },
      '/echo-chamber': {
        target: 'http://localhost:3007',
        changeOrigin: true,
      },
      '/starters': {
        target: 'http://localhost:3008',
        changeOrigin: true,
      },
    }
  },
})
