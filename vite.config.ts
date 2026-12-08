import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(({mode}) => {
  // `vite build --mode standalone` makes a folder that works when index.html is opened directly
  // (file://, no server): relative base + a single JS/CSS bundle that scripts/inline-standalone.mjs
  // then inlines into index.html. The normal build (GitHub Pages) is unchanged.
  const standalone = mode === 'standalone';
  return {
    base: standalone ? './' : '/portfolio/',
    build: standalone
      ? {
          outDir: 'dist-standalone',
          cssCodeSplit: false,
          assetsInlineLimit: 100_000, // inline imported assets (e.g. the Antigravity SVG) so nothing is left in assets/
          rollupOptions: {output: {inlineDynamicImports: true}},
        }
      : undefined,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
