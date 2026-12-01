import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { catalogHtml } from './build/catalog-html.js';

export default defineConfig({
  base: '/Nihe/',
  plugins: [catalogHtml()],
  build: {
    rolldownOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        studio: resolve(import.meta.dirname, 'studio/index.html'),
        card: resolve(import.meta.dirname, 'card/index.html'),
      },
    },
  },
});
