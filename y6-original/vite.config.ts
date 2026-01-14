import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/y6-original/',
  build: {
    outDir: '../dist/y6-original',
    emptyOutDir: true,
  },
  server: {
    port: 3003,
    strictPort: true,
  }
});
