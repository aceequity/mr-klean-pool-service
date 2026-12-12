import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        avondale: resolve(__dirname, 'avondale-pool-service.html'),
        goodyear: resolve(__dirname, 'goodyear-pool-service.html'),
        litchfieldPark: resolve(__dirname, 'litchfield-park-pool-service.html'),
        buckeyeSurprise: resolve(__dirname, 'buckeye-surprise-pool-service.html'),
      },
    },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
});
