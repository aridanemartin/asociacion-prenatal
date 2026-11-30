import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID ?? 'placeholder';
const dataset = process.env.PUBLIC_SANITY_DATASET ?? 'production';

export default defineConfig({
  // Cambiar `site` por el dominio definitivo antes de publicar.
  // site: 'https://example.org',
  integrations: [
    // Panel de control en /admin (Sanity Studio incrustado).
    sanity({ projectId, dataset, useCdn: false, studioBasePath: '/admin' }),
    react(),
  ],
});
