import { defineConfig, fontProviders } from 'astro/config'
import { homeGlyphs } from './src/data/home'
import { documentGlyphs } from './src/data/documents'

export default defineConfig({
  site: 'https://y-as-u-16.github.io',
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Noto Sans JP',
      cssVariable: '--font-noto',
      weights: [600, 900],
      styles: ['normal'],
      fallbacks: ['Hiragino Sans', 'sans-serif'],
      options: { experimental: { glyphs: [homeGlyphs()] } },
    },
    {
      provider: fontProviders.google(),
      name: 'Noto Sans JP',
      cssVariable: '--font-document',
      weights: [400, 700],
      styles: ['normal'],
      fallbacks: ['Hiragino Sans', 'sans-serif'],
      options: { experimental: { glyphs: [documentGlyphs()] } },
    },
  ],
})
