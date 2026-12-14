// @ts-check
// blog.masaril.dev: a second static site in this repo (REQUIREMENTS Appendix A, decision 11).
// Build from the repo root with `npm run build:blog` (astro build --root blog).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://blog.masaril.dev',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
  // Prism marks code with classes; Shiki would write style="" attributes, which the CSP blocks.
  markdown: { syntaxHighlight: 'prism' },
  prefetch: false,
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/og/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Every script and stylesheet stays external, as on masaril.dev, so the CSP needs no hashes.
      assetsInlineLimit: 0,
    },
    // Shared components, styles and helpers live in ../src.
    server: { fs: { allow: ['..'] } },
  },
});
