import { motion } from 'framer-motion'
import { useEffect, useState, type ComponentType } from 'react'
import { findGame } from '../data/games'
import { stopAudio } from '../lib/audio'
import { wantMusic } from '../lib/music'
import { go } from '../lib/router'
import { recordPractice } from '../lib/settings'
import { getReturnTo } from '../lib/teacher'
import { Icon, RoundButton } from '../components/ui'
import { WellDone } from '../components/WellDone'
import { Balloons } from './Balloons'
import { Baskets } from './Baskets'
import { Frog } from './Frog'
import { Pairs } from './Pairs'
import { Paint } from './Paint'
import { Stones } from './Stones'

/** What every fairground game gets. It reports how far along it is and which things went right or wrong. */
export interface GameProps {
  color: string
  /** 0 to 1, for the bar at the top. */
  onProgress: (share: number) => void
  /** Something was answered: "word:cat" or "sound:s". */
  onAnswer: (subject: string, right: boolean) => void
  onDone: () => void
}

const screens: Record<string, ComponentType<GameProps>> = { balloons: Balloons, frog: Frog, pairs: Pairs, stones: Stones, baskets: Baskets, paint: Paint }
/** Games that are about hearing sounds stay quiet; the others have music. */
const musical = ['paint', 'pairs']

/** The frame round each fairground game: back button, progress, and the well-done screen at the end. */
export function PlayScreen({ id }: { id: string }) {
  const game = findGame(`play-${id}`)!
  const Game = screens[id]
  const [attempt, setAttempt] = useState(0)
  const [share, setShare] = useState(0)
  const [done, setDone] = useState(false)
  const [answers, setAnswers] = useState<{ subject: string; right: boolean }[]>([])
  const leave = () => go(getReturnTo() || '/games')

  useEffect(() => {
    if (musical.includes(id)) wantMusic(true)
    return () => wantMusic(false)
  }, [])

  const missed = [...new Set(answers.filter((a) => !a.right).map((a) => a.subject))]
  useEffect(() => {
    if (done) recordPractice(missed, answers.filter((a) => a.right).map((a) => a.subject))
  }, [done])

  return (
    <div className={`screen lesson play play-${id}`} style={{ ['--accent' as string]: game.color }}>
      <header className="lesson-top">
        <RoundButton label="Back to the games" onClick={leave}>
          <span style={{ color: game.color }}>{Icon.back}</span>
        </RoundButton>
        <h1 className="lesson-title">{game.label}</h1>
        {id !== 'paint' && (
          <div className="progress">
            <motion.div className="progress-fill" style={{ background: game.color }} animate={{ width: `${(done ? 1 : share) * 100}%` }} />
          </div>
        )}
      </header>
      <main className="lesson-body">
        {done ? (
          <WellDone
            id={game.id}
            stars={missed.length <= 1 ? 3 : missed.length <= 4 ? 2 : 1}
            missed={missed}
            color={game.color}
            onAgain={() => {
              setDone(false)
              setShare(0)
              setAnswers([])
              setAttempt((n) => n + 1)
            }}
            onBack={leave}
          />
        ) : (
          <Game
            key={attempt}
            color={game.color}
            onProgress={setShare}
            onAnswer={(subject, right) => setAnswers((a) => [...a, { subject, right }])}
            onDone={() => {
              stopAudio()
              setDone(true)
            }}
          />
        )}
      </main>
    </div>
  )
}
