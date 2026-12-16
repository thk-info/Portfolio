// Configuration Astro du portfolio.
// `site` et `base` correspondent à l'adresse GitHub Pages : https://thk-info.github.io/Portfolio/
// Si le dépôt change de nom, modifiez `base` (et `site` si le compte GitHub change).
import { defineConfig } from 'astro/config';
import yaml from '@rollup/plugin-yaml';
import { remarkMasquerMarqueurs } from './src/lib/remark-masquer.mjs';

export default defineConfig({
  site: 'https://thk-info.github.io',
  base: '/Portfolio',
  trailingSlash: 'ignore',
  markdown: {
    remarkPlugins: [remarkMasquerMarqueurs],
  },
  vite: {
    plugins: [yaml()],
  },
});
