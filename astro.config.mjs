import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://mahadevrs.github.io',
  base: '/Resume',
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Geist',
      cssVariable: '--font-geist',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
