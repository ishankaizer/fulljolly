import { motion } from 'framer-motion'
import { quizzes, type QuizTab } from '../data/quizzes'
import { go } from '../lib/router'
import { loadProgress } from '../lib/settings'
import { Icon, Stars } from './ui'

/** The tests that belong to a section, at the end of its page. */
export function QuizRow({ tabs }: { tabs: QuizTab[] }) {
  const progress = loadProgress()
  return (
    <section className="block">
      <h2 className="block-title">Show what you know</h2>
      <div className="quiz-row">
        {quizzes
          .filter((q) => tabs.includes(q.tab))
          .map((q) => (
            <motion.button key={q.id} type="button" className="quiz-card" style={{ ['--accent' as string]: q.color }} whileTap={{ scale: 0.95, y: 3 }} onClick={() => go(`/quiz/${q.id}`)}>
              <span className="quiz-medal">{Icon.medal}</span>
              <span className="quiz-name">{q.title}</span>
              <Stars count={progress[q.id] ?? 0} size={18} />
            </motion.button>
          ))}
      </div>
    </section>
  )
}
