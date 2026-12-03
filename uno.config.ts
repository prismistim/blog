import { defineConfig, presetIcons, presetWind4, transformerDirectives } from 'unocss'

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
      main: 'var(--astro-font-en), var(--astro-font-ja)',
      ubuntu: 'var(--astro-font-ubuntu)',
      mono: 'var(--astro-font-mono)'
    }
  }
})
