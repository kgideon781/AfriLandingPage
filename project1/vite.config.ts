import path from "path"
// import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,      // Force the port to 3000
    host: '0.0.0.0', // Listen on all network interfaces
    strictPort: true,
    watch: {
      usePolling: true, // Required for HMR to work on Windows/macOS with Docker volumes
    },
    proxy: {
      '/journal_api': { target: 'http://10.176.203.209:8000', changeOrigin: true },
      '/authApi':     { target: 'http://10.176.203.209:8000', changeOrigin: true },
      '/api':         { target: 'http://10.176.203.209:8000', changeOrigin: true },
      '/media':       { target: 'http://10.176.203.209:8000', changeOrigin: true },
      '/static':      { target: 'http://10.176.203.209:8000', changeOrigin: true },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          charts: ['chart.js'],
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    }},
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
