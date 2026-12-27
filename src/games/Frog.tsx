import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { units, type Word } from '../data/curriculum'
import { pause, prompt, sfx, word } from '../lib/audio'
import { useVoice } from '../lib/useVoice'
import { Pic } from '../components/Pic'
import { Drawing, Footer, Icon, RoundButton, WordText, hasPicture, shuffle } from '../components/ui'
import type { GameProps } from './PlayScreen'

const ROUNDS = 7

/** Rhyming: the frog only eats words that rhyme with his. Tap one and it flies into his mouth. */
export function Frog({ color, onProgress, onAnswer, onDone }: GameProps) {
  const rounds = useMemo(() => {
    const families = shuffle(units.flatMap((u) => u.families)).filter((f) => f.words.filter(hasPicture).length >= 2)
    return families.slice(0, ROUNDS).map((f) => {
      const [own, food] = shuffle(f.words.filter(hasPicture))
      const wrong = shuffle(families.filter((x) => x !== f)).slice(0, 2).map((x) => shuffle(x.words.filter(hasPicture))[0])
      return { own, food, flies: shuffle([food, ...wrong]) }
    })
  }, [])
  const [at, setAt] = useState(0)
  const [eaten, setEaten] = useState(false)
  const [wrong, setWrong] = useState<string[]>([])
  const { talking, say, alive } = useVoice()
  const { own, food, flies } = rounds[at]

  useEffect(() => {
    void say(...(at === 0 ? [prompt('g-frog')] : [pause(300)]), pause(100), word(own.text))
  }, [at])

  const feed = (w: Word) => {
    if (eaten || wrong.includes(w.text)) return
    const right = w.text === food.text
    onAnswer(`word:${food.text}`, right)
    if (!right) {
      sfx.boing()
      setWrong([...wrong, w.text])
      void say(word(own.text), pause(250), word(w.text))
      return
    }
    setEaten(true)
    window.setTimeout(sfx.gulp, 380)
    onProgress((at + 1) / ROUNDS)
    void say(pause(700), word(own.text), pause(180), word(w.text), pause(450)).then(() => {
      if (!alive.current) return
      if (at + 1 >= ROUNDS) return onDone()
      setEaten(false)
      setWrong([])
      setAt(at + 1)
    })
  }

  return (
    <div className="activity frog-game">
      <div className="flies" key={at}>
        {flies.map((w, i) => {
          const gone = eaten && w.text === food.text
          return (
            <motion.button
              key={w.text}
              type="button"
              className="fly"
              initial={{ y: -80, opacity: 0 }}
              animate={
                gone
                  ? { x: `${(1 - i) * 105}%`, y: '165%', scale: 0.12, opacity: [1, 1, 0] }
                  : wrong.includes(w.text)
                    ? { x: [0, -10, 10, 0], y: 0, opacity: 0.4 }
                    : { y: [0, -9, 0], opacity: 1 }
              }
              transition={gone ? { duration: 0.5, ease: 'easeIn' } : wrong.includes(w.text) ? { duration: 0.4 } : { y: { duration: 1.7 + i * 0.3, repeat: Infinity }, opacity: { duration: 0.3 } }}
              onClick={() => feed(w)}
              aria-label={w.text}
            >
              <i className="wing left" aria-hidden />
              <i className="wing right" aria-hidden />
              <span className="fly-body">
                <span className="fly-pic">
                  <Drawing word={w} size="100%" />
                </span>
                <WordText text={w.text} size={30} />
              </span>
            </motion.button>
          )
        })}
      </div>
      <div className="frog-pond">
        <motion.button type="button" className="frog" animate={eaten ? { scaleY: [1, 1.22, 0.86, 1], y: [0, -16, 0, 0] } : { scaleY: [1, 1.03, 1] }} transition={eaten ? { duration: 0.8 } : { duration: 2, repeat: Infinity }} style={{ originY: 1 }} onClick={() => say(word(own.text))} aria-label={`Hear ${own.text}`}>
          <Pic e="🐸" size="100%" />
        </motion.button>
        <motion.button key={own.text} type="button" className="frog-sign" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }} onClick={() => say(word(own.text))}>
          <span className="fly-pic">
            <Drawing word={own} size="100%" />
          </span>
          <WordText text={own.text} size={38} />
        </motion.button>
      </div>
      <Footer mood={eaten ? 'cheer' : wrong.length ? 'think' : talking ? 'talk' : 'idle'}>
        <RoundButton label="Hear it again" onClick={() => say(prompt('g-frog'), word(own.text))}>
          <span style={{ color }}>{Icon.speaker}</span>
        </RoundButton>
      </Footer>
    </div>
  )
}
