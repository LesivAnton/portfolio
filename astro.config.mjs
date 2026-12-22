// @ts-check
import { defineConfig } from 'astro/config';

// Fully static output: `npm run build` writes plain HTML and assets to dist/,
// which Cloudflare Workers serves as static assets (see wrangler.jsonc).
export default defineConfig({
  output: 'static',
  build: { format: 'file' },
});
