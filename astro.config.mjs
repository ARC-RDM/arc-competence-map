import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: process.env.PAGES_SITE_ORIGIN,
  base: process.env.PAGES_BASE_PATH || '/',
  server: { host: '127.0.0.1' },
  devToolbar: { enabled: false },
});
