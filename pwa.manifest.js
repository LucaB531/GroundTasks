// Web app manifest used by vite-plugin-pwa (installation on the iPhone home screen).
export const pwaManifest = {
  name: 'GroundTasks',
  short_name: 'GroundTasks',
  description: 'Track assigned departures and arrivals during the shift.',
  lang: 'en',
  start_url: '.',
  scope: '.',
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#0f172b',
  theme_color: '#0f172b',
  icons: [
    { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
    { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
    { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}
