import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { prompt, sfx } from '../lib/audio'
import { wantMusic } from '../lib/music'
import { savePlaced, stickerBook, stickers, type Placed } from '../lib/rewards'
import { go } from '../lib/router'
import { currentProfile } from '../lib/settings'
import { useVoice } from '../lib/useVoice'
import { Backdrop } from '../components/Scene'
import { Pic } from '../components/Pic'
import { Icon, RoundButton } from '../components/ui'

/** The sticker book: a garden to decorate with every sticker won. They can be moved and put back as often as you like. */
export function StickerScreen() {
  const { owned } = stickerBook()
  const [placed, setPlaced] = useState<Placed[]>(stickerBook().placed)
  const [held, setHeld] = useState<{ pic: string; x: number; y: number }>()
  const scene = useRef<HTMLDivElement>(null)
  const { say } = useVoice()
  const mine = stickers.slice(0, owned)

  useEffect(() => {
    wantMusic(true)
    if (owned) void say(prompt('stickers-intro'))
    return () => wantMusic(false)
  }, [])

  const inScene = (x: number, y: number) => {
    const r = scene.current!.getBoundingClientRect()
    return x > r.left && x < r.right && y > r.top && y < r.bottom ? { x: ((x - r.left) / r.width) * 100, y: ((y - r.top) / r.height) * 100 } : undefined
  }
  /** Pick a sticker up from the page or the picture; let go over the picture to stick it, anywhere else to put it away. */
  const pick = (e: React.PointerEvent, pic: string) => {
    e.preventDefault()
    sfx.pop()
    const next = placed.filter((p) => p.pic !== pic)
    setPlaced(next)
    setHeld({ pic, x: e.clientX, y: e.clientY })
    const move = (m: PointerEvent) => setHeld({ pic, x: m.clientX, y: m.clientY })
    const end = (u: PointerEvent) => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      setHeld(undefined)
      const spot = inScene(u.clientX, u.clientY)
      const all = spot ? [...next, { pic, ...spot }] : next
      if (spot) sfx.drop()
      setPlaced(all)
      savePlaced(all)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
  }
  const free = mine.filter((s) => !placed.some((p) => p.pic === s) && held?.pic !== s)

  return (
    <div className="screen lesson stickers" style={{ ['--accent' as string]: '#e85d8f' }}>
      <header className="lesson-top">
        <RoundButton label="Back" onClick={() => go('/')}>
          <span style={{ color: '#e85d8f' }}>{Icon.back}</span>
        </RoundButton>
        <h1 className="lesson-title">{currentProfile().name.startsWith('Player') ? 'My sticker book' : `${currentProfile().name}’s sticker book`}</h1>
        <span className="sticker-total">
          {owned} of {stickers.length}
        </span>
      </header>
      <main className="sticker-page">
        <div className="story-picture sticker-scene" ref={scene}>
          <Backdrop name="garden" />
          {placed.map((p) => (
            <motion.button
              key={p.pic}
              type="button"
              className="sticker-cut placed"
              style={{ left: `${p.x}%`, top: `${p.y}%`, x: '-50%', y: '-50%' }}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              onPointerDown={(e) => pick(e, p.pic)}
              aria-label="Move this sticker"
            >
              <Pic e={p.pic} size="100%" />
            </motion.button>
          ))}
          {!owned && <p className="sticker-empty">Finish a letter, a game or a story to win your first sticker!</p>}
        </div>
        <div className="sticker-tray">
          {free.map((s) => (
            <button key={s} type="button" className="sticker-cut" onPointerDown={(e) => pick(e, s)} aria-label="Pick up this sticker">
              <Pic e={s} size="100%" />
            </button>
          ))}
          {Array.from({ length: Math.min(stickers.length - owned, 6) }, (_, i) => (
            <span key={i} className="sticker-gap" aria-hidden>
              ?
            </span>
          ))}
        </div>
      </main>
      {held && (
        <span className="sticker-cut held" style={{ left: held.x, top: held.y }}>
          <Pic e={held.pic} size="100%" />
        </span>
      )}
    </div>
  )
}
