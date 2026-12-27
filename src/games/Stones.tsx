import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { letterSounds } from '../data/graphemes'
import { pause, prompt, sfx, sound } from '../lib/audio'
import { useVoice } from '../lib/useVoice'
import { Pip } from '../components/Pip'
import { shuffle } from '../components/ui'
import type { GameProps } from './PlayScreen'

const STEPS = 10

/** Alphabet order: help Pip hop across the pond by choosing the letter that comes next. */
export function Stones({ onProgress, onAnswer, onDone }: GameProps) {
  const start = useMemo(() => Math.floor(Math.random() * (26 - STEPS)), [])
  const [at, setAt] = useState(0)
  const [wrong, setWrong] = useState<string[]>([])
  const { talking, say } = useVoice()
  const here = letterSounds[start + at]
  const next = letterSounds[start + at + 1]
  const choices = useMemo(() => {
    // The letters around it are the ones a child mixes up, so those are the other choices.
    const near = shuffle(letterSounds.filter((l) => l !== next && l !== here && Math.abs(letterSounds.indexOf(l) - start - at) <= 5))
    return shuffle([next, ...near.slice(0, 2)])
  }, [at])

  useEffect(() => {
    if (at === 0) void say(prompt('g-stones'))
  }, [])

  const hop = (l: string) => {
    if (wrong.includes(l)) return
    if (l !== next) {
      sfx.splash()
      setWrong([...wrong, l])
      onAnswer(`sound:${next}`, false)
      // Say the letters leading up to the gap, the way a teacher would.
      const run = letterSounds.slice(Math.max(0, start + at - 2), start + at + 1)
      void say(pause(250), ...run.flatMap((x) => [sound(x), pause(150)]))
      return
    }
    sfx.boing()
    onAnswer(`sound:${next}`, wrong.length === 0)
    setWrong([])
    onProgress((at + 1) / STEPS)
    void say(pause(260), sound(l))
    if (at + 1 >= STEPS) window.setTimeout(onDone, 1300)
    setAt(at + 1)
  }

  const trail = Array.from({ length: STEPS + 1 }, (_, i) => letterSounds[start + i])
  return (
    <div className="activity game-full stones-game">
      <div className="stones-water">
        {/* The path slides under Pip, who stays in view. */}
        <motion.div className="stones-path" animate={{ x: `calc(var(--stone) * ${-at})` }} transition={{ type: 'spring', stiffness: 120, damping: 17 }}>
          {trail.map((l, i) => (
            <span key={l} className={`stone ${i <= at ? 'stone-on' : ''}`} style={{ ['--dip' as string]: `${i % 2 ? 26 : 0}px` }}>
              {i <= at ? l : i === at + 1 ? '?' : ''}
            </span>
          ))}
        </motion.div>
        <motion.div key={at} className="stones-pip" style={{ ['--dip' as string]: `${at % 2 ? 26 : 0}px` }} initial={at ? { y: -10 } : false} animate={at ? { y: [-10, -90, 0] } : { y: 0 }} transition={{ duration: 0.5 }}>
          <Pip mood={wrong.length ? 'think' : talking ? 'talk' : 'idle'} size={104} />
        </motion.div>
      </div>
      <div className="stone-choices">
        {at < STEPS &&
          choices.map((l, i) => (
            <motion.button key={`${at}-${l}`} type="button" className="stone stone-pick" initial={{ y: 60, opacity: 0 }} animate={wrong.includes(l) ? { y: 34, opacity: 0.35 } : { y: [0, -6, 0], opacity: 1 }} transition={wrong.includes(l) ? { duration: 0.4 } : { y: { duration: 2.2 + i * 0.4, repeat: Infinity }, opacity: { duration: 0.25 } }} whileTap={{ scale: 0.92 }} onClick={() => hop(l)} aria-label={l}>
              {l}
            </motion.button>
          ))}
      </div>
    </div>
  )
}
