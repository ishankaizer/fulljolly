import { motion } from 'framer-motion'
import { alphabet } from '../data/alphabet'
import { wordByText } from '../data/vocab'
import { go } from '../lib/router'
import { currentProfile, loadProgress } from '../lib/settings'
import { Drawing } from '../components/ui'
import { Pic } from '../components/Pic'
import { QuizRow } from '../components/QuizRow'
import { TabShell } from '../components/TabShell'
import { Today } from '../components/Today'

export const letterColors = ['#ff6b5e', '#2fb86a', '#7c5cff', '#2e8bff', '#f29a12', '#e85d8f']
export const colorForLetter = (letter: string) => letterColors[(letter.charCodeAt(0) - 97) % letterColors.length]

/** The front door: the garden of the Yellow House, with a block for every letter. */
export function AlphabetHome() {
  const progress = loadProgress()
  const next = alphabet.find((p) => !progress[`abc-${p.letter}`]) ?? alphabet[0]
  const started = alphabet.some((p) => progress[`abc-${p.letter}`])
  const { name } = currentProfile()
  return (
    <TabShell
      tab="abc"
      title="A to Z"
      line={name.startsWith('Player') ? (started ? 'Hello again! Ready for your next letter?' : 'Hello! I am Pip. Tap a letter!') : started ? `Hi, ${name}! Ready for your next letter?` : `Hi, ${name}! I am Pip. Tap a letter!`}
      hello={started ? 'hello-again' : 'welcome'}
      action={{ face: `${next.letter.toUpperCase()}${next.letter}`, label: `${started ? 'Keep going' : 'Start'} with letter ${next.letter.toUpperCase()}`, onClick: () => go(`/alphabet/${next.letter}`) }}
    >
      <Today />
      <main className="abc-grid">
        {alphabet.map((page, i) => {
          const word = wordByText(page.words[0])!
          const done = (progress[`abc-${page.letter}`] ?? 0) > 0
          return (
            <motion.button
              key={page.letter}
              type="button"
              className="abc-card"
              style={{ ['--accent' as string]: colorForLetter(page.letter) }}
              initial={{ y: -26, opacity: 0, rotate: i % 2 ? 4 : -4 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ delay: Math.min(i * 0.022, 0.5), type: 'spring', stiffness: 300, damping: 15 }}
              whileTap={{ scale: 0.92, y: 5 }}
              onClick={() => go(`/alphabet/${page.letter}`)}
              aria-label={`Letter ${page.letter.toUpperCase()}${done ? ', finished' : ''}`}
            >
              <span className="abc-card-letters">
                {page.letter.toUpperCase()}
                {page.letter}
              </span>
              <span className="abc-card-pic">
                <Drawing word={word} size="100%" />
              </span>
              {done && <span className="abc-card-star">{starIcon}</span>}
            </motion.button>
          )
        })}
      </main>
      <ShowCard />
      <QuizRow tabs={['abc']} />
    </TabShell>
  )
}

const starIcon = (
  <svg viewBox="0 0 24 24" width="30" height="30">
    <path d="M12 2.500l2.900 6 6.600.8-4.900 4.600 1.300 6.500L12 17.200l-5.900 3.200 1.300-6.500L2.500 9.300l6.600-.8z" fill="#ffc93c" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
  </svg>
)

/** The letter sound show: sit back, watch every letter go by and say its sound. */
export function ShowCard() {
  return (
    <motion.button type="button" className="show-card" whileTap={{ scale: 0.97, y: 4 }} onClick={() => go('/show')}>
      <span className="show-card-stage" aria-hidden>
        <span style={{ background: '#ff6b5e' }}>Aa</span>
        <span style={{ background: '#2e8bff' }}>Bb</span>
        <span style={{ background: '#2fb86a' }}>Cc</span>
      </span>
      <span className="show-card-text">
        <strong>The letter sound show</strong>
        Watch, listen and say every sound along
      </span>
      <span className="show-card-pic">
        <Pic e="🎬" size={56} />
      </span>
    </motion.button>
  )
}
