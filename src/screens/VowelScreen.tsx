import { motion } from 'framer-motion'
import { useState } from 'react'
import { findAlphabetPage } from '../data/alphabet'
import { familyId, units, type Vowel } from '../data/curriculum'
import { sentence } from '../lib/audio'
import { sentenceTokens } from '../lib/sentences'
import { getReturnTo } from '../lib/teacher'
import { go } from '../lib/router'
import { loadProgress } from '../lib/settings'
import { useVoice } from '../lib/useVoice'
import { MeetLetter, WordWall, WriteLetter } from '../components/LetterWork'
import { Drawing, Icon, RoundButton, Stars, hasPicture, vowelColor } from '../components/ui'

/** One vowel, on the same pattern as a letter page: its sound, tracing, its word families, a story line for each, a test. */
export function VowelScreen({ vowel }: { vowel: Vowel }) {
  const unit = units.find((u) => u.vowel === vowel)!
  const color = vowelColor[vowel]
  const progress = loadProgress()
  const { say } = useVoice()
  const [reading, setReading] = useState<{ line: string; at: number }>({ line: '', at: -1 })
  const read = async (line: string) => {
    setReading({ line, at: -1 })
    const finished = await say(sentence(line, (at) => setReading({ line, at })))
    if (finished) setReading({ line: '', at: -1 })
  }

  return (
    <div className="screen abc-page" style={{ ['--accent' as string]: color }}>
      <header className="lesson-top">
        <RoundButton label="Back to words" onClick={() => go(getReturnTo() || '/words')}>
          <span style={{ color }}>{Icon.back}</span>
        </RoundButton>
        <nav className="abc-nav" aria-label="Other vowels">
          {units
            .filter((u) => u.vowel !== vowel)
            .map((u) => (
              <button key={u.vowel} type="button" className="abc-turn" style={{ ['--accent' as string]: vowelColor[u.vowel] }} onClick={() => go(`/vowel/${u.vowel}`)} aria-label={`Vowel ${u.vowel}`}>
                {u.vowel}
              </button>
            ))}
        </nav>
      </header>

      <main className="abc-stack">
        <MeetLetter letter={vowel} keyword={unit.keyword.text} />
        <WriteLetter letter={vowel} color={color} progressId={`vowel-${vowel}`} />
        <section className="abc-panel">
          <h2>Word families</h2>
          <div className="families">
            {unit.families.map((f) => {
              const id = familyId(vowel, f.rime)
              return (
                <motion.button key={f.rime} type="button" className="family-tile" whileTap={{ scale: 0.95, y: 3 }} onClick={() => go(`/lesson/${id}`)} aria-label={`the ${f.rime} family`}>
                  <span className="family-tile-rime">{f.rime}</span>
                  <span className="family-tile-pics">
                    {f.words
                      .filter(hasPicture)
                      .slice(0, 3)
                      .map((w) => (
                        <Drawing key={w.text} word={w} size={44} />
                      ))}
                  </span>
                  <Stars count={progress[id] ?? 0} size={18} />
                </motion.button>
              )
            })}
          </div>
        </section>
        <section className="abc-panel">
          <h2>Read a line</h2>
          <div className="line-list">
            {unit.families.map((f) => (
              <button key={f.line} type="button" className="line-row" onClick={() => read(f.line)} aria-label={f.line}>
                <span className="line-play">{Icon.speaker}</span>
                <span>
                  {sentenceTokens(f.line).map((t, i) => (
                    <span key={i} className={reading.line === f.line && reading.at === i ? 'word-lit' : ''}>
                      {t.shown}
                      {t.punct}{' '}
                    </span>
                  ))}
                </span>
              </button>
            ))}
          </div>
        </section>
        <WordWall letter={vowel} words={findAlphabetPage(vowel)!.words} />
        <motion.button type="button" className="quiz-card vowel-test" whileTap={{ scale: 0.96, y: 3 }} onClick={() => go(`/quiz/quiz-${vowel}`)}>
          <span className="quiz-medal">{Icon.medal}</span>
          <span className="quiz-name">Show what you know</span>
          <Stars count={progress[`quiz-${vowel}`] ?? 0} size={20} />
        </motion.button>
      </main>
    </div>
  )
}
