import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { alphabet } from '../data/alphabet'
import { vowelColor, Drawing, Footer, Icon, RoundButton, shuffle } from '../components/ui'
import { pause, prompt, sfx, sound, word } from '../lib/audio'
import { useVoice } from '../lib/useVoice'
import { wordByText } from '../data/vocab'
import type { GameProps } from './PlayScreen'

const PER_ROUND = 5
const ROUNDS = 2
const twins = ['ck']

/** Sorting by first sound: drop each picture in the basket it starts with. Drag it there, or just tap the basket. */
export function Baskets({ color, onProgress, onAnswer, onDone }: GameProps) {
  const rounds = useMemo(() => {
    const pages = shuffle(alphabet.filter((p) => p.letter !== 'x' && p.words.length >= 3))
    return Array.from({ length: ROUNDS }, (_, r) => {
      const first = pages[r]
      const second = pages.slice(ROUNDS).find((p) => !twins.includes([p.letter, first.letter].sort().join('')) && p !== pages[1 - r])!
      const things = shuffle([first, second].flatMap((p) => shuffle(p.words).slice(0, 3).map((t) => ({ word: wordByText(t)!, letter: p.letter }))))
      return { letters: [first.letter, second.letter], things: things.slice(0, PER_ROUND) }
    })
  }, [])
  const [round, setRound] = useState(0)
  const [at, setAt] = useState(0)
  const [inside, setInside] = useState<{ side: number; text: string }[]>([])
  const [shake, setShake] = useState<number>()
  const [busy, setBusy] = useState(false)
  const board = useRef<HTMLDivElement>(null)
  const { talking, say, alive } = useVoice()
  const { letters, things } = rounds[round]
  const thing = things[at]

  useEffect(() => {
    if (!thing) return
    void say(...(round === 0 && at === 0 ? [prompt('g-baskets'), pause(250)] : [pause(150)]), word(thing.word.text))
  }, [round, at])

  const put = (side: number) => {
    if (busy || !thing) return
    const right = letters[side] === thing.letter
    onAnswer(`sound:${thing.letter}`, right)
    if (!right) {
      sfx.boing()
      setShake(side)
      window.setTimeout(() => setShake(undefined), 500)
      void say(sound(letters[side]), pause(300), word(thing.word.text))
      return
    }
    sfx.drop()
    setBusy(true)
    setInside([...inside, { side, text: thing.word.text }])
    onProgress((round * PER_ROUND + at + 1) / (ROUNDS * PER_ROUND))
    void say(pause(150), sound(thing.letter), pause(150), word(thing.word.text), pause(200)).then(() => {
      if (!alive.current) return
      setBusy(false)
      if (at + 1 < things.length) return setAt(at + 1)
      if (round + 1 >= ROUNDS) return onDone()
      sfx.right()
      setInside([])
      setAt(0)
      setRound(round + 1)
    })
  }

  return (
    <div className="activity" ref={board}>
      <div className="basket-thing">
        <AnimatePresence mode="popLayout">
          {!busy && thing && (
            <motion.button
              key={`${round}-${at}`}
              type="button"
              className="picture basket-pic"
              drag
              dragSnapToOrigin
              whileDrag={{ scale: 1.1, zIndex: 5 }}
              initial={{ y: -80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ scale: 0, y: 160, opacity: 0 }}
              onTap={() => say(word(thing.word.text))}
              onDragEnd={(_, info) => {
                const r = board.current!.getBoundingClientRect()
                if (info.offset.y > 50) put(info.point.x - window.scrollX < r.left + r.width / 2 ? 0 : 1)
              }}
              aria-label={thing.word.text}
            >
              <Drawing word={thing.word} size="78%" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      <div className="baskets">
        {letters.map((l, side) => (
          <motion.button key={`${round}-${l}`} type="button" className="basket" style={{ ['--accent' as string]: Object.values(vowelColor)[(round * 2 + side) % 5] }} animate={shake === side ? { rotate: [0, -5, 5, -3, 0] } : {}} whileTap={{ scale: 0.95 }} onClick={() => put(side)} aria-label={`The ${l} basket`}>
            <span className="basket-inside">
              {inside
                .filter((x) => x.side === side)
                .map((x) => (
                  <motion.i key={x.text} initial={{ y: -60, scale: 1.6 }} animate={{ y: 0, scale: 1 }}>
                    <Drawing word={wordByText(x.text)!} size="100%" />
                  </motion.i>
                ))}
            </span>
            <span className="basket-body">{l}</span>
          </motion.button>
        ))}
      </div>
      <Footer mood={busy ? 'cheer' : talking ? 'talk' : 'idle'}>
        <RoundButton label="Hear the word" onClick={() => thing && say(word(thing.word.text))}>
          <span style={{ color }}>{Icon.speaker}</span>
        </RoundButton>
      </Footer>
    </div>
  )
}
