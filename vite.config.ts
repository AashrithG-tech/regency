import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    modulePreload: {
      polyfill: false,
    },
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        gate: path.resolve(__dirname, 'gate.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('/src/gate/') || id.endsWith('/gate.html')) {
            return undefined;
          }
          if (id.includes('node_modules')) {
            if (
              id.includes('react-router-dom') ||
              id.includes('react-dom') ||
              id.includes(`${path.sep}react${path.sep}`)
            ) {
              return 'vendor';
            }
            if (
              id.includes('framer-motion') ||
              id.includes('gsap') ||
              id.includes('lenis')
            ) {
              return 'motion';
            }
            if (id.includes('lucide-react')) {
              return 'icons';
            }
          }
          return undefined;
        },
      },
    },
  },
});
