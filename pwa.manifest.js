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
  background_color: '#171717',
  theme_color: '#171717',
  icons: [
    { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
    { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
    { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}
