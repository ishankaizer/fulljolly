import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import { Howler } from 'howler'
import '@fontsource/andika/latin-400.css'
import '@fontsource/andika/latin-700.css'
import '@fontsource-variable/fredoka/wght.css'
import './styles.css'
import './world.css'
import './print.css'
import { App } from './App'
import { loadRecordings } from './lib/recordings'
import { startOffline } from './lib/offline'
import { syncPublished } from './lib/publish'

// Phones and tablets keep sound off until the first touch. Wake both the audio
// player and the built-in voice on that first touch so later lessons can talk.
window.addEventListener(
  'pointerdown',
  () => {
    Howler.ctx?.resume?.()
    if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(' ')
      u.volume = 0
      window.speechSynthesis.speak(u)
    }
  },
  { once: true },
)

startOffline()

// Bring this tablet's voice up to date with the shared library: on launch, and when the app comes back to the
// front after a while. Quietly does nothing offline.
let lastSync = Date.now()
void loadRecordings().then(() => syncPublished())
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && Date.now() - lastSync > 10 * 60 * 1000) {
    lastSync = Date.now()
    void syncPublished()
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
)
