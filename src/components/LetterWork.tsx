import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { wordByText } from '../data/vocab'
import { pause, prompt, sound, word } from '../lib/audio'
import { sfx } from '../lib/sfx'
import { cheerLine } from '../data/prompts'
import { finish } from '../lib/rewards'
import { loadProgress } from '../lib/settings'
import { useVoice } from '../lib/useVoice'
import { NewSticker } from './NewSticker'
import { StrokeDemo } from './StrokeDemo'
import { StrokeTrace } from './StrokeTrace'
import { Confetti, Icon, Picture, Stars, fit } from './ui'

// What an alphabet page and a vowel page have in common: meet the letter, watch it being written, trace it, and hear
// words that start with it.

/** Highlight the letter a word is here for: its first letter, or the x in box. */
function Highlighted({ text, letter }: { text: string; letter: string }) {
  const at = Math.max(0, text.indexOf(letter))
  return (
    <span className="abc-word-text">
      {text.slice(0, at)}
      <b>{text[at]}</b>
      {text.slice(at + 1)}
    </span>
  )
}

export function MeetLetter({ letter, keyword }: { letter: string; keyword: string }) {
  const { say } = useVoice()
  const upper = letter.toUpperCase()
  const pic = wordByText(keyword)!
  const hear = () => say(sound(letter), pause(250), sound(letter), pause(250), word(keyword))
  useEffect(() => {
    void hear()
  }, [letter])
  return (
    <section className="abc-meet">
      <button type="button" className="abc-meet-letters" onClick={hear} aria-label={`Hear the sound of ${letter}`}>
        {[upper, letter].map((l, i) => (
          <motion.span
            key={l}
            initial={{ y: -90, rotate: i ? 14 : -14, opacity: 0 }}
            animate={{ y: 0, rotate: i ? 3 : -3, opacity: 1 }}
            transition={{ delay: i * 0.12, type: 'spring', stiffness: 240, damping: 11 }}
          >
            {l}
          </motion.span>
        ))}
        <i>{Icon.speaker}</i>
      </button>
      <motion.button type="button" className="abc-meet-word" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.35, type: 'spring', stiffness: 220, damping: 13 }} onClick={() => say(word(keyword))} aria-label={keyword}>
        <Picture word={pic} size={fit(130, 0.2)} />
        <Highlighted text={keyword} letter={letter} />
      </motion.button>
    </section>
  )
}

/** Watch each letter being written, then trace it. Finishing both keeps the stars and may win a sticker. */
export function WriteLetter({ letter, color, progressId }: { letter: string; color: string; progressId: string }) {
  const { say } = useVoice()
  const [done, setDone] = useState<string[]>([])
  const [watching, setWatching] = useState<string[]>([])
  const [sticker, setSticker] = useState<string>()
  const pair = [letter.toUpperCase(), letter]
  const complete = done.length === pair.length
  const size = Math.min(230, Math.floor((window.innerWidth - 84) / 2))

  useEffect(() => {
    if (!complete) return
    setSticker(finish(progressId, 3))
    sfx.cheer()
    void say(pause(400), prompt(cheerLine()))
  }, [complete])

  return (
    <section className="abc-panel abc-write">
      {complete && <Confetti pieces={40} />}
      <h2>
        Trace the letters <Stars count={complete ? 3 : (loadProgress()[progressId] ?? 0)} size={22} />
      </h2>
      <p className="abc-hint">Start at the red dot. Follow the numbers with your finger.</p>
      <div className="abc-pair">
        {pair.map((l) => {
          const watch = watching.includes(l)
          return (
            <figure key={l}>
              {watch ? <StrokeDemo letter={l} color={color} size={size} /> : <StrokeTrace letter={l} color={color} size={size} onDone={() => setDone((d) => (d.includes(l) ? d : [...d, l]))} />}
              <button type="button" className="watch-btn" onClick={() => setWatching((w) => (watch ? w.filter((x) => x !== l) : [...w, l]))}>
                {watch ? Icon.pencil : Icon.play}
                {watch ? 'My turn' : 'Show me'}
              </button>
            </figure>
          )
        })}
      </div>
      <AnimatePresence>
        {complete && (
          <motion.div className="abc-complete" initial={{ scale: 0 }} animate={{ scale: 1 }}>
            Lovely writing! {sticker && <NewSticker pic={sticker} />}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export function WordWall({ letter, words, note }: { letter: string; words: string[]; note?: string }) {
  const { say } = useVoice()
  const [on, setOn] = useState('')
  const hear = async (t: string) => {
    setOn(t)
    await say(sound(letter), pause(120), word(t))
    setOn((cur) => (cur === t ? '' : cur))
  }
  return (
    <section className="abc-panel">
      <h2>{note ? `Words with ${letter}` : `Words that start with ${letter}`}</h2>
      <div className="abc-words">
        {words.map((t) => (
          <motion.button key={t} type="button" className="abc-word" animate={on === t ? { y: [0, -14, 0], rotate: [0, -5, 5, 0] } : { y: 0, rotate: 0 }} transition={{ duration: 0.6 }} onClick={() => hear(t)} aria-label={t}>
            <Picture word={wordByText(t)!} size={fit(112, 0.16)} />
            <Highlighted text={t} letter={letter} />
          </motion.button>
        ))}
      </div>
    </section>
  )
}
