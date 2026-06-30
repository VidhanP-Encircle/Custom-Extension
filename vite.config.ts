import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    // Generate an output that Chrome understands.
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'src/popup.html')
      },
      output: {
        // We disable hashes in filenames so manifest.json can reliably point to 'popup.js'
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]'
      }
    },
    // Don't minify too aggressively, as obfuscation is banned in Chrome Web Store
    minify: 'terser',
    terserOptions: {
      mangle: false, // Prevents aggressive mangling
    },
    outDir: 'dist',
    emptyOutDir: true,
  }
});
