import { bundledSoundUrls } from './audio'

// Keeping the app up to date, and working without the internet.
//
// The service worker holds only the app itself (code, styles, fonts, logos), so a new version is in place within
// seconds. The hundreds of sounds and pictures are saved afterwards, a few at a time, by the page. They used to be part
// of the new version, and a tablet went on showing the old app for minutes until every last one had arrived.

/** Must match the name in vite.config.ts. */
const MEDIA = 'media'

/** Screens it is fine to reload on: nobody is in the middle of anything. */
const atRest = () => ['', '#/', '#/sounds', '#/words', '#/games', '#/books'].includes(window.location.hash)

/** Is this page already the version the server has now? */
async function upToDate() {
  try {
    const page = await (await fetch('/index.html', { cache: 'no-store' })).text()
    const mine = document.querySelector<HTMLScriptElement>('script[type="module"][src*="/assets/"]')
    return Boolean(mine && page.includes(new URL(mine.src).pathname))
  } catch {
    return true // offline: nothing newer to be had
  }
}

/** Show the new version once: at launch straight away, otherwise as soon as the child is between things. */
function showNewVersion() {
  const launching = performance.now() < 20_000
  if (launching || atRest()) return window.location.reload()
  window.addEventListener('hashchange', () => atRest() && window.location.reload())
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && window.location.reload())
}

/** Save every sound and picture for use without the internet, and forget the ones no longer used. */
async function saveMedia() {
  const list = await fetch('/pics/index.json', { cache: 'no-store' })
  if (!list.ok) return
  const pics = (await list.json()) as string[]
  const wanted = [...bundledSoundUrls, ...pics.map((p) => `/pics/${p}.svg`)].map((u) => new URL(u, window.location.href).href)
  const cache = await caches.open(MEDIA)
  const have = new Set((await cache.keys()).map((r) => r.url))
  const keep = new Set(wanted)
  await Promise.all([...have].filter((u) => !keep.has(u)).map((u) => cache.delete(u)))
  const queue = wanted.filter((u) => !have.has(u))
  const worker = async () => {
    for (let u = queue.shift(); u; u = queue.shift()) {
      // One that fails is simply tried again at the next launch.
      const res = await fetch(u, { priority: 'low' }).catch(() => undefined)
      if (res?.ok) await cache.put(u, res)
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker))
}

export function startOffline() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  if (navigator.serviceWorker.controller) {
    let asked = false
    navigator.serviceWorker.addEventListener('controllerchange', async () => {
      if (asked) return
      asked = true
      if (await upToDate()) asked = false
      else showNewVersion()
    })
  }
  // Registered by hand: the plugin's own helper reloads the page the moment a version arrives, even mid-lesson.
  void navigator.serviceWorker
    .register('/sw.js')
    .then((registration) => {
      const check = () => void registration.update().catch(() => undefined)
      document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check())
      window.addEventListener('online', check)
      window.addEventListener('focus', check)
      window.setInterval(check, 10 * 60 * 1000)
      return navigator.serviceWorker.ready
    })
    // After the first screen has had its own pictures and voice.
    .then(() => window.setTimeout(() => void saveMedia().catch(() => undefined), 3000))
    .catch(() => undefined)
}
