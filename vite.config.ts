import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// While developing, the voice library's server functions run from scripts/dev-api.mjs (npm run dev:api).
const api = { '/api': 'http://localhost:4180' }

export default defineConfig({
  server: { proxy: api },
  preview: { proxy: api },
  // Short sounds stay files instead of being written into the code, which would make the app slow to open.
  build: { assetsInlineLimit: (file) => (file.endsWith('.mp3') ? false : undefined) },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false, // registered by hand in main.tsx so it can check for updates
      includeAssets: ['icon.svg', 'brand/*.png'],
      workbox: {
        // Said out loud because the plugin does not add them by itself: without them a new version sits waiting until
        // every tab with the app is closed, and a tablet can show an old one for days.
        skipWaiting: true,
        clientsClaim: true,
        // Only the app itself, so a new version is in place within seconds. Sounds and pictures are saved afterwards by
        // src/lib/offline.ts. Adding them here made every tablet show the old app for minutes after each update.
        globPatterns: ['**/*.{js,css,html,woff2}', 'icon.svg', 'brand/*.png'],
        // Opening the app always asks the server for the newest page. The saved copy is for when there is no internet.
        directoryIndex: null,
        navigateFallback: null,
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) => request.mode === 'navigate' && !url.pathname.startsWith('/api/'),
            // Copied into the service worker as text, so it can only use what is written inside it.
            handler: async ({ request }) => {
              const saved = () => caches.match('/index.html', { ignoreSearch: true })
              const network = fetch(request)
              const slow = new Promise<undefined>((done) => setTimeout(done, 4000))
              try {
                const page = await Promise.race([network, slow])
                if (page?.ok) return page
              } catch {
                // no internet
              }
              return (await saved()) ?? network
            },
          },
          {
            urlPattern: ({ url, sameOrigin }) => sameOrigin && /\.(mp3|m4a|ogg|wav)$/.test(url.pathname),
            handler: 'CacheFirst',
            options: { cacheName: 'media' },
          },
          {
            urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith('/pics/') && url.pathname.endsWith('.svg'),
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'media' },
          },
        ],
      },
      manifest: {
        name: 'Learning Circle',
        short_name: 'Learning Circle',
        description: 'Phonics lessons from Yellow House Foundation School.',
        theme_color: '#fff8ea',
        background_color: '#fff8ea',
        display: 'fullscreen',
        orientation: 'any',
        icons: [
          { src: 'brand/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'brand/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'brand/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
