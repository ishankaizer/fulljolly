import { useEffect, useRef, useState } from 'react'
import { letterSounds } from '../data/graphemes'
import { stickerBook, stickers } from '../lib/rewards'
import { prompt, sfx, sound } from '../lib/audio'
import { useVoice } from '../lib/useVoice'
import { Pic, picUrl } from '../components/Pic'
import { Icon } from '../components/ui'
import type { GameProps } from './PlayScreen'

const colors = ['#e8483f', '#f29a12', '#ffc93c', '#2fb86a', '#17b3a3', '#2e8bff', '#7c5cff', '#e85d8f', '#8f5a30', '#1c2b4f', '#ffffff']
const starters = ['🌸', '⭐', '❤️', '🐞']

/** A big sheet of paper: paints, stamps (including every sticker won) and a letter to colour in. */
export function Paint({ onDone }: GameProps) {
  const paper = useRef<HTMLCanvasElement>(null)
  const holder = useRef<HTMLDivElement>(null)
  const past = useRef<ImageData[]>([])
  const last = useRef<{ x: number; y: number }>(undefined)
  const [color, setColor] = useState(colors[5])
  const [stamp, setStamp] = useState<string>()
  const [letter, setLetter] = useState<string>()
  const [used, setUsed] = useState(false)
  const { say } = useVoice()
  const stamps = [...starters, ...stickers.slice(0, stickerBook().owned)]

  useEffect(() => {
    const c = paper.current!
    const r = holder.current!.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    c.width = r.width * dpr
    c.height = r.height * dpr
    const g = c.getContext('2d', { willReadFrequently: true })!
    g.scale(dpr, dpr)
    g.lineCap = g.lineJoin = 'round'
    void say(prompt('g-paint'))
  }, [])

  const ctx = () => paper.current!.getContext('2d')!
  const where = (e: React.PointerEvent) => {
    const r = paper.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }
  const down = (e: React.PointerEvent) => {
    const c = paper.current!
    c.setPointerCapture(e.pointerId)
    past.current = [...past.current.slice(-8), ctx().getImageData(0, 0, c.width, c.height)]
    setUsed(true)
    const p = where(e)
    if (stamp) {
      const img = new Image()
      const size = Math.min(110, c.clientWidth / 5)
      img.onload = () => ctx().drawImage(img, p.x - size / 2, p.y - size / 2, size, size)
      img.src = picUrl(stamp)
      return sfx.drop()
    }
    last.current = p
    line(p, p)
  }
  const line = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const g = ctx()
    g.strokeStyle = color
    g.lineWidth = color === '#ffffff' ? 34 : 18
    g.beginPath()
    g.moveTo(a.x, a.y)
    g.lineTo(b.x, b.y + 0.01)
    g.stroke()
  }
  const undo = () => {
    const p = past.current.pop()
    if (p) ctx().putImageData(p, 0, 0)
    sfx.whoosh()
  }

  return (
    <div className="activity paint">
      <div className="paint-paper" ref={holder}>
        {letter && <span className="paint-letter">{letter}</span>}
        <canvas
          ref={paper}
          onPointerDown={down}
          onPointerMove={(e) => {
            if (!last.current) return
            const p = where(e)
            line(last.current, p)
            last.current = p
          }}
          onPointerUp={() => (last.current = undefined)}
          onPointerCancel={() => (last.current = undefined)}
        />
      </div>
      <div className="paint-tools">
        <div className="paint-pots">
          {colors.map((c) => (
            <button key={c} type="button" className={!stamp && c === color ? 'on' : ''} style={{ background: c }} onClick={() => { setColor(c); setStamp(undefined); sfx.tap() }} aria-label={c === '#ffffff' ? 'Rubber' : `Paint ${c}`} />
          ))}
        </div>
        <div className="paint-stamps">
          {stamps.map((s) => (
            <button key={s} type="button" className={s === stamp ? 'on' : ''} onClick={() => { setStamp(s === stamp ? undefined : s); sfx.pop() }} aria-label="Stamp">
              <Pic e={s} size={38} />
            </button>
          ))}
        </div>
        <div className="paint-buttons">
          <button
            type="button"
            onClick={() => {
              const next = letterSounds[(letter ? letterSounds.indexOf(letter) + 1 : 0) % 26]
              setLetter(next)
              void say(sound(next))
            }}
            aria-label="A letter to colour in"
          >
            Aa
          </button>
          <button type="button" onClick={undo} aria-label="Undo">
            {Icon.again}
          </button>
          <button type="button" className="paint-done" disabled={!used} onClick={onDone} aria-label="Finished">
            {Icon.check}
          </button>
        </div>
      </div>
    </div>
  )
}
