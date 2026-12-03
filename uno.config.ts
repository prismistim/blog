import { defineConfig, presetIcons, presetWebFonts, presetWind4, transformerDirectives } from 'unocss'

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
