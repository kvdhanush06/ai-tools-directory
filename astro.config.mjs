import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aitoolsdirectory.allkvd.dev',
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'never'
  }
});
