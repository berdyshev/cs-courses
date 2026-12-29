import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import handoutPrint from './src/plugins/handout-print.mjs';

export default defineConfig({
  site: 'https://berdyshev.github.io',
  base: '/cs-courses',
  markdown: {
    rehypePlugins: [handoutPrint],
    shikiConfig: {
      theme: 'github-light',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
