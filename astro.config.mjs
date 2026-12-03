import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import vercel from '@astrojs/vercel'
import { defineConfig, fontProviders } from 'astro/config'
import UnoCSS from 'unocss/astro'

// https://astro.build/config
export default defineConfig({
  site: 'https://blog.snowsphere.net',
  image: {
    domains: ['images.microcms-assets.io'],
  },
  integrations: [
    mdx(),
    sitemap(),
    UnoCSS({
      injectReset: true,
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'dark-plus',
    },
  },
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Manrope',
      cssVariable: '--astro-font-en',
      weights: ['200 800'],
      styles: ['normal'],
      fallbacks: []
    },
    {
      provider: fontProviders.google(),
      name: 'Ubuntu Sans',
      cssVariable: '--astro-font-ubuntu',
      weights: [600, 800],
      styles: ['normal'],
      fallbacks: ['sans-serif']
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Sans JP',
      cssVariable: '--astro-font-ja',
      weights: [400, 500, 700],
      styles: ['normal'],
      fallbacks: ['sans-serif']
    },
    {
      provider: fontProviders.google(),
      name: 'M PLUS 1 Code',
      cssVariable: '--astro-font-mono',
      weights: [400],
      styles: ['normal'],
      fallbacks: ['monospace']
    },
  ]
})
