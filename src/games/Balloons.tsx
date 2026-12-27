import { useEffect, useMemo, useRef, useState } from 'react'
import { letterSounds } from '../data/graphemes'
import { praise } from '../data/prompts'
import { pause, prompt, sfx, sound } from '../lib/audio'
import { useVoice } from '../lib/useVoice'
import { Footer, Icon, RoundButton, shuffle } from '../components/ui'
import type { GameProps } from './PlayScreen'

const colors = ['#ff6b5e', '#2e8bff', '#2fb86a', '#7c5cff', '#f29a12', '#e85d8f']
const LANES = 5
const POPS = 3
const ROUNDS = 5

interface Balloon {
  id: number
  letter: string
  lane: number
  color: string
  secs: number
  popped?: boolean
}

/** Balloons drift up carrying letters. Pop the ones that make the sound you hear. */
export function Balloons({ color, onProgress, onAnswer, onDone }: GameProps) {
  // Letters that sound alike (c, k, q) or are rare are left out, so what you hear has one clear answer.
  const targets = useMemo(() => shuffle(letterSounds.filter((l) => !'ckqx'.includes(l))).slice(0, ROUNDS), [])
  const [round, setRound] = useState(0)
  const [pops, setPops] = useState(0)
  const [sky, setSky] = useState<Balloon[]>([])
  const [won, setWon] = useState(false)
  const count = useRef(0)
  const { talking, say, alive } = useVoice()
  const target = targets[round]
  const others = useMemo(() => shuffle(targets.concat(shuffle(letterSounds.filter((l) => !'ckqx'.includes(l)))).filter((l) => l !== target)).slice(0, 5), [round])

  useEffect(() => {
    void say(prompt('g-balloons'), pause(150), sound(target), pause(400), sound(target))
  }, [round])

  const launch = () =>
    setSky((now) => {
      const n = count.current++
      // Every other balloon or so is the right one, and there is always one on the way.
      const letter = n % 2 === 0 || !now.some((b) => !b.popped && b.letter === target) ? target : others[n % others.length]
      const busy = now.slice(-3).map((b) => b.lane)
      const lane = shuffle(Array.from({ length: LANES }, (_, i) => i).filter((i) => !busy.includes(i)))[0]
      return [...now.slice(-12), { id: n, letter, lane, color: colors[(n * 5 + lane) % colors.length], secs: 7.5 + (n % 3) * 0.8 }]
    })
  useEffect(() => {
    launch()
    const t = window.setInterval(launch, 950)
    return () => window.clearInterval(t)
  }, [round])

  const pop = (b: Balloon) => {
    if (b.popped || won) return
    if (b.letter !== target) {
      sfx.boing()
      onAnswer(`sound:${target}`, false)
      void say(pause(80), sound(b.letter), pause(250), prompt('g-balloons'), sound(target))
      return
    }
    sfx.burst()
    onAnswer(`sound:${target}`, true)
    setSky((now) => now.map((x) => (x.id === b.id ? { ...x, popped: true } : x)))
    const made = pops + 1
    onProgress((round * POPS + made) / (ROUNDS * POPS))
    if (made < POPS) {
      setPops(made)
      void say(pause(60), sound(target))
      return
    }
    sfx.right()
    setWon(true)
    setPops(POPS)
    if (round + 1 < ROUNDS) {
      void say(pause(250), prompt(praise()), pause(200)).then(() => {
        if (!alive.current) return
        setWon(false)
        setPops(0)
        setSky([])
        setRound(round + 1)
      })
    } else window.setTimeout(onDone, 700)
  }

  return (
    <div className="activity game-full">
      <div className="balloon-sky">
        {sky.map((b) => (
          <button
            key={b.id}
            type="button"
            className={`balloon ${b.popped ? 'balloon-popped' : ''}`}
            style={{ left: `${((b.lane + 0.5) / LANES) * 100}%`, animationDuration: `${b.secs}s`, ['--accent' as string]: b.color }}
            onPointerDown={() => pop(b)}
            aria-label={b.letter}
          >
            <svg viewBox="0 0 100 150" aria-hidden>
              <path d="M50 112q-10 18 2 36" stroke="#fff" strokeWidth="3" fill="none" />
              <path d="M50 4c28 0 44 22 44 48 0 30-24 56-44 60C30 108 6 82 6 52 6 26 22 4 50 4z" fill="var(--accent)" />
              <path d="M43 111h14l5 10H38z" fill="var(--accent)" />
              <path d="M24 34q6-16 20-18" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".6" fill="none" />
            </svg>
            <span>{b.letter}</span>
          </button>
        ))}
      </div>
      <Footer mood={talking ? 'talk' : 'idle'}>
        <span className="pop-count" aria-label={`${pops} of ${POPS} popped`}>
          {Array.from({ length: POPS }, (_, i) => (
            <i key={i} className={i < pops ? 'on' : ''} style={{ ['--accent' as string]: color }} />
          ))}
        </span>
        <RoundButton label="Hear the sound" onClick={() => say(sound(target))}>
          <span style={{ color }}>{Icon.speaker}</span>
        </RoundButton>
      </Footer>
    </div>
  )
}
