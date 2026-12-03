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
      cssVariable: '--font-en'
    },
    {
      provider: fontProviders.google(),
      name: 'Ubuntu Sans',
      cssVariable: '--font-ubuntu'
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Sans JP',
      cssVariable: '--font-ja'
    },
    {
      provider: fontProviders.google(),
      name: 'M PLUS 1 Code',
      cssVariable: '--font-mplus1-code'
    },
  ]
})
