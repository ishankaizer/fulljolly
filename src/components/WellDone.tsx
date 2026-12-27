import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { cheerLine } from '../data/prompts'
import { wordByText } from '../data/vocab'
import { pause, prompt, sentence, sfx, sound, word as wordClip } from '../lib/audio'
import { finish } from '../lib/rewards'
import { go } from '../lib/router'
import { useVoice } from '../lib/useVoice'
import { NewSticker } from './NewSticker'
import { Pip } from './Pip'
import { Confetti, Icon, Picture, RoundButton, Stars, WordText, fit, hasPicture } from './ui'

/**
 * The end of anything: stars, a new sticker, and what to practise again, said kindly. Wrong answers are never
 * punished; they are "getting stronger at these". Being shown is what saves the stars and hands over the sticker.
 */
export function WellDone({
  id,
  stars,
  missed,
  color,
  next,
  score,
  onAgain,
  onBack,
}: {
  /** Progress id the stars are kept under. */
  id: string
  stars: number
  missed: string[]
  color: string
  /** Where the big next button goes. */
  next?: string
  /** For tests: "8 out of 10". */
  score?: string
  onAgain: () => void
  onBack: () => void
}) {
  const { say } = useVoice()
  const won = useRef<{ sticker?: string }>(undefined)
  won.current ??= { sticker: finish(id, stars) }
  const { sticker } = won.current
  useEffect(() => {
    sfx.cheer()
    void say(pause(500), prompt(stars === 3 ? cheerLine() : 'done-3'), pause(200), ...(sticker ? [prompt('new-sticker')] : []))
  }, [])
  // Keep the list short enough to fit on a phone: a few words or sounds, or a couple of sentences.
  const sentences = missed.filter((m) => m.startsWith('sentence:')).slice(0, window.innerHeight < 700 ? 1 : 2)
  const shown = [...missed.filter((m) => !m.startsWith('sentence:')).slice(0, sentences.length ? 2 : window.innerHeight < 700 ? 4 : 6), ...sentences]

  return (
    <div className="activity done">
      <Confetti pieces={70} />
      <div className="done-hero">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 180, damping: 10 }}>
          <Pip mood={missed.length ? 'proud' : 'cheer'} size={Math.min(fit(170, 0.22), Math.round(window.innerWidth * 0.3))} />
        </motion.div>
        <div className="done-words">
          <h2 className="done-title">{stars === 3 ? 'Amazing!' : stars === 2 ? 'Great work!' : 'You did it!'}</h2>
          <div className="done-stars">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                initial={{ scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.35 + i * 0.18, type: 'spring', stiffness: 260, damping: 12 }}
              >
                <Stars count={i < stars ? 1 : 0} max={1} size={fit(56, 0.075)} />
              </motion.span>
            ))}
          </div>
          {score && <p className="done-score">{score}</p>}
        </div>
      </div>
      {sticker && <NewSticker pic={sticker} />}

      {shown.length ? (
        <motion.section className="reflect" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }}>
          <h3>You are getting stronger at these. Tap one to hear it again.</h3>
          <div className="reflect-list">
            {shown.map((key) => (
              <PracticeChip key={key} subject={key} color={color} />
            ))}
          </div>
        </motion.section>
      ) : (
        <motion.p className="reflect-clean" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }}>
          {Icon.check} Everything right the first time!
        </motion.p>
      )}

      <div className="done-actions">
        <RoundButton label="Back to the map" onClick={onBack}>
          <span style={{ color }}>{Icon.home}</span>
        </RoundButton>
        <RoundButton label="Play again" onClick={onAgain}>
          <span style={{ color }}>{Icon.again}</span>
        </RoundButton>
        {next && (
          <RoundButton label="Next" color={color} onClick={() => go(next)} pulse>
            <span style={{ color: '#fff' }}>{Icon.next}</span>
          </RoundButton>
        )}
      </div>
    </div>
  )
}

/** One thing to practise again on the well-done screen: tap it to hear it. */
export function PracticeChip({ subject, color }: { subject: string; color: string }) {
  const { say } = useVoice()
  const at = subject.indexOf(':')
  const kind = subject.slice(0, at)
  const text = subject.slice(at + 1)
  const w = kind === 'word' ? wordByText(text) : undefined
  const hear = () =>
    kind === 'sound' ? say(sound(text)) : kind === 'word' ? say(wordClip(text)) : say(sentence(text))
  return (
    <motion.button type="button" className={`reflect-chip reflect-${kind}`} whileTap={{ scale: 0.93, y: 2 }} onClick={hear} aria-label={`Hear ${text}`}>
      {w && hasPicture(w) && <Picture word={w} size={44} />}
      {kind === 'sound' ? (
        <span className="reflect-sound" style={{ background: color }}>
          {text}
        </span>
      ) : kind === 'word' ? (
        <WordText text={text} size={26} />
      ) : (
        <span className="reflect-sentence">{text}</span>
      )}
    </motion.button>
  )
}
