import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { pwaManifest } from './pwa.manifest.js'

// https://vite.dev/config/
export default defineConfig({
  // Relative base: works on GitHub Pages under any repository name.
  base: './',
  plugins: [
    vue(),
    ui({
      // Dark mode only: the `dark` class is set on <html> in index.html.
      colorMode: false,
      // Single page, no vue-router: links are plain anchors.
      router: false,
      ui: {
        colors: {
          primary: 'green',
          neutral: 'neutral',
        },
      },
      // Bundle the icons used in the source, so they work offline on the apron.
      icon: {
        clientBundle: { scan: true },
      },
    }),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['logo.svg', 'apple-touch-icon.png'],
      manifest: pwaManifest,
      // Pre-cache the font files too, so the font shows on the first offline start.
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],
})
