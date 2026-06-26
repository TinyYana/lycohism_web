// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Static output by default — deployable to Cloudflare Pages / GitHub Pages / Vercel.
// 若要部署到 GitHub Pages 的子路徑，設定 base 即可（例如 base: '/lycohism'）。
export default defineConfig({
  site: 'https://tinyyana.com',
  integrations: [react()],
});
