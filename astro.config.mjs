// @ts-check
import { defineConfig } from 'astro/config';

// Statik çıktı; bağdaştırıcı yok (KK-19).
export default defineConfig({
  site: 'https://shifttheory.tech',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  devToolbar: {
    enabled: false,
  },
});
