import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import remarkCallouts from './src/plugins/remark-callouts.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://professor.pages.dev',
  output: 'static',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    mdx(),
  ],
  markdown: {
    remarkPlugins: [remarkCallouts],
    shikiConfig: {
      themes: {
        light: 'github-dark',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
