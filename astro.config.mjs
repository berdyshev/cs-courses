import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import handoutPrint from './src/plugins/handout-print.mjs';
import courseImages, { courseImagesRemark } from './src/plugins/course-images.mjs';

export default defineConfig({
  site: 'https://berdyshev.github.io',
  base: '/cs-courses',
  integrations: [courseImages()],
  markdown: {
    remarkPlugins: [courseImagesRemark],
    rehypePlugins: [handoutPrint],
    shikiConfig: {
      theme: 'github-light',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
