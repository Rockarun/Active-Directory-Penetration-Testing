import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import remarkCallouts from './src/plugins/remark-callouts.mjs';

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  site: 'https://professor.pages.dev',
  output: "hybrid",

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

  adapter: cloudflare()
});