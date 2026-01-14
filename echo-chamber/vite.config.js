import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        port: 3007,
        strictPort: true
    },
    base: '/echo-chamber/',
    build: {
        outDir: '../dist/echo-chamber',
        emptyOutDir: true
    }
});
