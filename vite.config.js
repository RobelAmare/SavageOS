import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  // Treat ./assets/ as the static public directory.
  // Files are served from / in dev and copied to dist/ root on build.
  // Reference them as /filename.ext (root-absolute) everywhere.
  publicDir: 'assets',
  build: { outDir: 'dist' },
  server: { port: 3000, open: true },
});
