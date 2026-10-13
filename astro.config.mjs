import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL?.trim() || 'https://mohammed-personalspace.pages.dev',
  output: 'static',
  devToolbar: { enabled: false },
});
