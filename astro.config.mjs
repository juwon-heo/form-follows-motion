// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: set SITE to https://<user>.github.io and BASE to /<repo>.
// The deploy workflow fills these in automatically. Locally the site runs at /.
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
});
