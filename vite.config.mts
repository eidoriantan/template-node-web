import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import 'dotenv/config';

const port = process.env.PORT || 3000;

export default defineConfig({
  root: './src/frontend',
  plugins: [
    react()
  ],
  server: {
    proxy: {
      '/api': {
        target: `http://localhost:${port}`
      }
    },
    port: 8080
  },
  build: {
    outDir: '../../build',
    sourcemap: true,
    manifest: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
        }
      }
    }
  }
});
