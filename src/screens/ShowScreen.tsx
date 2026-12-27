import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { alphabet } from '../data/alphabet'
import { partsOf } from '../data/graphemes'
import { wordByText } from '../data/vocab'
import { pause, prompt, sfx, sound, stopAudio, word } from '../lib/audio'
import { go } from '../lib/router'
import { finish } from '../lib/rewards'
import { getReturnTo } from '../lib/teacher'
import { useVoice } from '../lib/useVoice'
import { Drawing, Icon, RoundButton } from '../components/ui'
import { Pip } from '../components/Pip'
import { colorForLetter } from './AlphabetHome'

// The letter sound show: a sit-back programme that plays by itself. Every letter comes on stage, capital and small,
// says its sound twice and brings a picture; then sounds are joined into words. A child can pause it or jump about.

type Turn = { kind: 'letter'; letter: string; word: string } | { kind: 'blend'; word: string }

const turns: Turn[] = [
  ...alphabet.map((p): Turn => ({ kind: 'letter', letter: p.letter, word: p.words[0] })),
  ...['at', 'cat', 'sat', 'hen', 'pig', 'dog', 'sun', 'frog'].map((w): Turn => ({ kind: 'blend', word: w })),
]
const colors = ['#ff6b5e', '#2e8bff', '#2fb86a', '#7c5cff']

export function ShowScreen() {
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [lit, setLit] = useState(-1)
  const [met, setMet] = useState(false)
  const { talking, say } = useVoice()
  const turn = turns[at]
  const color = turn.kind === 'letter' ? colorForLetter(turn.letter) : colors[at % colors.length]

  useEffect(() => {
    let live = true
    setLit(-1)
    setMet(false)
    const run = async () => {
      if (turn.kind === 'letter') {
        const l = turn.letter
        if (at === 0 && !(await say(prompt('show-start'), pause(300)))) return
        if (!(await say(pause(300), sound(l), pause(420), sound(l), pause(420)))) return
        if (!live) return
        setMet(true)
        if (!(await say(word(turn.word), pause(800)))) return
      } else {
        if (turns[at - 1]?.kind === 'letter' && !(await say(prompt('show-blend'), pause(200)))) return
        const parts = partsOf(wordByText(turn.word)!)
        for (const slow of [420, 120]) {
          for (let i = 0; i < parts.length; i++) {
            if (!live) return
            setLit(i)
            if (!(await say(sound(parts[i]), pause(slow)))) return
          }
        }
        if (!live) return
        setLit(99)
        setMet(true)
        if (!(await say(word(turn.word), pause(1000)))) return
      }
      if (!live || !playing) return
      if (at < turns.length - 1) setAt(at + 1)
      else {
        finish('show', 3)
        sfx.cheer()
        setPlaying(false)
      }
    }
    void run()
    return () => {
      live = false
    }
  }, [at, playing])

  const jump = (to: number) => {
    sfx.whoosh()
    setAt(Math.max(0, Math.min(turns.length - 1, to)))
  }

  return (
    <div className="screen show" style={{ ['--accent' as string]: color }}>
      <header className="lesson-top">
        <RoundButton label="Leave the show" onClick={() => go(getReturnTo() || '/')}>
          <span style={{ color }}>{Icon.back}</span>
        </RoundButton>
        <div className="progress" aria-label={`${at + 1} of ${turns.length}`}>
          <div className="progress-fill" style={{ background: 'var(--sun)', width: `${((at + 1) / turns.length) * 100}%` }} />
        </div>
      </header>

      <main className="show-stage">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={at}
            className="show-turn"
            initial={{ y: 90, opacity: 0, rotate: 3 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 17 }}
          >
            {turn.kind === 'letter' ? (
              <button type="button" className="show-letters" onClick={() => say(sound(turn.letter))} aria-label={`Hear ${turn.letter}`}>
                <motion.span animate={{ y: [0, -14, 0] }} transition={{ duration: 0.8, repeat: Infinity }}>
                  {turn.letter.toUpperCase()}
                </motion.span>
                <motion.span animate={{ y: [0, -14, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}>
                  {turn.letter}
                </motion.span>
              </button>
            ) : (
              <div className={`show-parts ${lit === 99 ? 'show-parts-joined' : ''}`}>
                {partsOf(wordByText(turn.word)!).map((p, i) => (
                  <motion.button key={i} type="button" className={lit === i || lit === 99 ? 'lit' : ''} animate={{ y: lit === i ? -18 : 0 }} onClick={() => say(sound(p))}>
                    {p}
                  </motion.button>
                ))}
              </div>
            )}
            <div className="show-pic">
              {met && (
                <motion.button
                  type="button"
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 13 }}
                  onClick={() => say(word(turn.word))}
                >
                  <span>
                    <Drawing word={wordByText(turn.word)!} size="100%" />
                  </span>
                  {turn.word}
                </motion.button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="activity-footer show-foot">
        <Pip mood={talking ? 'talk' : playing ? 'idle' : 'proud'} size={110} />
        <div className="footer-actions">
          <RoundButton label="Back one" onClick={() => jump(at - 1)}>
            <span style={{ color, display: 'inline-flex' }}>{Icon.back}</span>
          </RoundButton>
          <RoundButton
            label={playing ? 'Pause' : 'Play'}
            color="#ffc93c"
            onClick={() => {
              if (playing) stopAudio()
              else if (at === turns.length - 1) setAt(0)
              setPlaying(!playing)
            }}
          >
            {playing ? Icon.pause : <span className="big-play">{Icon.play}</span>}
          </RoundButton>
          <RoundButton label="Next one" onClick={() => jump(at + 1)}>
            <span style={{ color }}>{Icon.next}</span>
          </RoundButton>
        </div>
      </footer>
    </div>
  )
}
