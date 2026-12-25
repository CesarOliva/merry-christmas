import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
    base: './',
    plugins: [react()],
    test: {
        environment: 'jsdom',
        setupFiles: './src/tests/setup.ts',
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (!id.includes('node_modules')) return;
                    if (/node_modules\/(three|three-stdlib|@react-three)/.test(id)) return 'three-scene';
                    if (/node_modules\/(framer-motion|motion-dom|motion-utils)/.test(id)) return 'motion';
                    if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react-vendor';
                    if (id.includes('node_modules/lucide-react')) return 'icons';
                },
            },
        },
    },
});
