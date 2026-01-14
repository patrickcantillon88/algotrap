import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    base: '/starters/',
    build: {
        outDir: '../dist/starters',
        emptyOutDir: true
    },
    server: {
        port: 3008,
        strictPort: true
    }
});
