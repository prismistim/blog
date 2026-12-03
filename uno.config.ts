import type { WebFontsOptions } from '@unocss/preset-web-fonts'
import { createLocalFontProcessor } from '@unocss/preset-web-fonts/local'
import { defineConfig, presetIcons, presetWebFonts, presetWind4, transformerDirectives } from 'unocss'

export const fontConfig: WebFontsOptions = {
  provider: 'fontsource',
  fonts: {
    main: ['Ubuntu Sans', 'IBM Plex Sans JP'],
    monospace: 'M PLUS 1 Code',
  },
  processors: createLocalFontProcessor({
    cacheDir: 'node_modules/.cache/fonts',
    fontAssetsDir: 'public/assets/fonts',
    fontServeBaseUrl: '/assets/fonts',
  }),
}

export default defineConfig({
  transformers: [transformerDirectives()],
  presets: [
    presetWind4(),
    presetIcons({
      collections: {
        mynaui: () => import('@iconify-json/mynaui/icons.json').then((i) => i.default),
      },
    }),
  ],
  theme: {
    font: {
      main: 'var(--font-en), var(--font-ja)',
      ubuntu: 'var(--font-ubuntu)',
      mono: 'var(--font-mono)'
    }
  }
})
