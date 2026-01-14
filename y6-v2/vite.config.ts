import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/y6-v2/',
  build: {
    outDir: '../dist/y6-v2',
    emptyOutDir: true,
  },
  server: {
    port: 3004,
    strictPort: true,
  }
});
