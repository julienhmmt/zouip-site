import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://julienhmmt.github.io',
  base: '/zouip-site',
  // garde les adresses /aide et /aide.html, et /en/ pour l'anglais
  build: { format: 'preserve' },
});
