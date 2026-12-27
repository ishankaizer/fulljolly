import { motion } from 'framer-motion'
import { alphabet } from '../data/alphabet'
import { books } from '../data/books'
import { games } from '../data/games'
import { pathway } from '../data/course'
import { go } from '../lib/router'
import { days, dayStreak, today } from '../lib/rewards'
import { describe, pageByRoute } from '../lib/routes'
import { loadProgress } from '../lib/settings'
import { Icon } from './ui'

/** Three small things to do today: carry on learning, play a game, read a story. The same three all day. */
function plan(): { route: string; kind: string; color: string }[] {
  const stars = loadProgress()
  const done = days().done
  const seed = [...today()].reduce((n, c) => n + c.charCodeAt(0), 0)
  // Something finished today stays on the plan, ticked, instead of being swapped for the next thing.
  const letter = alphabet.find((p) => done.includes(`abc-${p.letter}`)) ?? alphabet.find((p) => !stars[`abc-${p.letter}`])
  const lesson = pathway.find((id) => done.includes(id)) ?? pathway.find((id) => !stars[id]) ?? pathway[seed % pathway.length]
  const book = books.find((b) => done.includes(`book-${b.id}`)) ?? books.find((b) => !stars[`book-${b.id}`]) ?? books[seed % books.length]
  const game = games.find((g) => done.includes(g.id)) ?? games[seed % games.length]
  return [
    letter ? { route: `alphabet/${letter.letter}`, kind: 'Learn', color: '#ff6b5e' } : { route: `lesson/${lesson}`, kind: 'Learn', color: '#ff6b5e' },
    { route: game.route, kind: 'Play', color: '#f29a12' },
    { route: `book/${book.id}`, kind: 'Read', color: '#2e8bff' },
  ]
}

export function Today() {
  const steps = plan()
  const done = days().done
  const ticked = steps.map((s) => done.includes(pageByRoute(s.route)?.progressId ?? ''))
  const all = ticked.every(Boolean)
  const streak = dayStreak()
  const next = ticked.indexOf(false)
  return (
    <section className="today" aria-label="Today">
      <div className="today-head">
        <h2>{all ? 'All done today!' : 'Today'}</h2>
        {streak > 0 && (
          <span className="streak">
            {Icon.sun} {streak} {streak === 1 ? 'day' : 'days in a row'}
          </span>
        )}
      </div>
      <ol className="today-steps">
        {steps.map((s, i) => (
          <li key={s.route}>
            <motion.button
              type="button"
              className={`today-step ${ticked[i] ? 'today-done' : i === next ? 'today-next' : ''}`}
              style={{ ['--accent' as string]: s.color }}
              whileTap={{ scale: 0.95, y: 3 }}
              onClick={() => go(`/${s.route}`)}
            >
              <span className="today-mark">{ticked[i] ? Icon.check : i + 1}</span>
              <span className="today-text">
                <small>{s.kind}</small>
                {describe(s.route)}
              </span>
            </motion.button>
          </li>
        ))}
      </ol>
    </section>
  )
}
