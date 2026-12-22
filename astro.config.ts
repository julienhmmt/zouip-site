import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://julienhmmt.github.io',
  base: '/zouip-site',
  // garde les adresses /aide et /aide.html, et /en/ pour l'anglais
  build: { format: 'preserve' },
  // GitHub Pages ne permet pas d'en-têtes HTTP : politique de contenu en balise meta.
  // Astro ajoute les empreintes des styles ; rien d'autre que le site lui-même n'est chargé.
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self'", "font-src 'self'", "base-uri 'none'", "form-action 'none'"],
    },
  },
});
