import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { units, type Word } from '../data/curriculum'
import { pause, prompt, sfx, word } from '../lib/audio'
import { useVoice } from '../lib/useVoice'
import { Drawing, WordText, hasPicture, shuffle } from '../components/ui'
import type { GameProps } from './PlayScreen'

const SIZES = [4, 6] // pairs in each round

/** Find the pairs: every word card has a picture card. Turning a card over says what is on it. */
export function Pairs({ onProgress, onAnswer, onDone }: GameProps) {
  const [round, setRound] = useState(0)
  const { say, alive } = useVoice()
  const cards = useMemo(() => {
    const words = shuffle(units.flatMap((u) => u.families.flatMap((f) => f.words)).filter(hasPicture))
    const picked = words.filter((w, i) => words.findIndex((x) => x.text === w.text) === i).slice(0, SIZES[round])
    return shuffle(picked.flatMap((w) => [{ w, side: 'word' as const }, { w, side: 'pic' as const }]))
  }, [round])
  const [up, setUp] = useState<number[]>([])
  const [found, setFound] = useState<string[]>([])
  const [seen, setSeen] = useState<Set<number>>(new Set())

  useEffect(() => {
    if (round === 0) void say(prompt('g-pairs'))
  }, [])

  const turn = (i: number) => {
    if (up.length === 2 || up.includes(i) || found.includes(cards[i].w.text)) return
    sfx.page()
    const now = [...up, i]
    setUp(now)
    if (now.length === 1) return void say(pause(120), word(cards[i].w.text))
    const [a, b] = now.map((n) => cards[n].w)
    const match = a.text === b.text
    // Turning over a card whose partner has not been seen yet is luck, not a mistake.
    const known = cards.some((c, n) => n !== now[0] && c.w.text === a.text && seen.has(n))
    if (match || known) onAnswer(`word:${a.text}`, match)
    setSeen(new Set([...seen, ...now]))
    void say(pause(120), word(b.text), pause(match ? 250 : 650)).then(() => {
      if (!alive.current) return
      if (match) settle(a)
      setUp([])
    })
  }
  const settle = (w: Word) => {
    sfx.right()
    const all = [...found, w.text]
    setFound(all)
    const before = SIZES.slice(0, round).reduce((a, b) => a + b, 0)
    onProgress((before + all.length) / SIZES.reduce((a, b) => a + b, 0))
    if (all.length < SIZES[round]) return
    window.setTimeout(() => {
      if (round + 1 >= SIZES.length) return onDone()
      setFound([])
      setSeen(new Set())
      setRound(round + 1)
    }, 900)
  }

  return (
    <div className="activity game-full">
      <div className={`pairs pairs-${cards.length}`}>
        {cards.map((c, i) => {
          const open = up.includes(i) || found.includes(c.w.text)
          return (
            <button key={`${round}-${i}`} type="button" className={`pair ${open ? 'pair-open' : ''} ${found.includes(c.w.text) ? 'pair-found' : ''}`} onClick={() => turn(i)} aria-label={open ? c.w.text : 'A card, face down'}>
              <motion.span className="pair-turn" initial={{ rotateY: 0, scale: 0 }} animate={{ rotateY: open ? 180 : 0, scale: 1 }} transition={{ rotateY: { duration: 0.35 }, scale: { delay: i * 0.03, type: 'spring', stiffness: 260, damping: 16 } }}>
                <span className="pair-back" aria-hidden>
                  <img src="/brand/school.png" alt="" />
                </span>
                <span className="pair-front">{c.side === 'pic' ? <Drawing word={c.w} size="100%" /> : <WordText text={c.w.text} size={40} />}</span>
              </motion.span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
