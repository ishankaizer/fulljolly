import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { praise } from '../data/prompts'
import { findQuiz, type Choice, type Question } from '../data/quizzes'
import { pause, prompt, sentence, sfx, sound, word, type Clip } from '../lib/audio'
import { go } from '../lib/router'
import { recordPractice } from '../lib/settings'
import { getReturnTo } from '../lib/teacher'
import { useVoice } from '../lib/useVoice'
import { Drawing, Footer, Icon, RoundButton } from '../components/ui'
import { WellDone } from '../components/WellDone'

const asksFor = (q: Question): Clip[] => [prompt(q.ask), pause(180), ...(q.sound ? [sound(q.sound), pause(500), sound(q.sound)] : []), ...(q.say ? [word(q.say)] : [])]

/** The answer said out loud afterwards, so every question also teaches. */
const tells = (q: Question): Clip[] => {
  const at = q.subject.indexOf(':')
  const [kind, text] = [q.subject.slice(0, at), q.subject.slice(at + 1)]
  return kind === 'sound' ? [sound(q.sound ?? text)] : kind === 'sentence' ? [sentence(text)] : [word(text)]
}

const Face = ({ c }: { c: Choice }) => (
  <>
    {c.word && (
      <span className="quiz-pic">
        <Drawing word={c.word} size="100%" />
      </span>
    )}
    {c.text && <span className={`quiz-text ${c.text.length > 12 ? 'quiz-text-long' : c.text.length > 5 ? 'quiz-text-mid' : ''}`}>{c.text}</span>}
  </>
)

/** A test of ten questions. A wrong answer shows the right one and moves on; nothing is ever lost. */
export function QuizScreen({ id }: { id: string }) {
  const quiz = findQuiz(id)!
  const [attempt, setAttempt] = useState(0)
  const questions = useMemo(() => quiz.make(), [attempt])
  const [at, setAt] = useState(0)
  const [picked, setPicked] = useState<number>()
  const [results, setResults] = useState<boolean[]>([])
  const { talking, say } = useVoice()
  const q = questions[at]
  const leave = () => go(getReturnTo() || { abc: '/', sounds: '/sounds', words: '/words', sentences: '/words' }[quiz.tab])

  useEffect(() => {
    if (!q) return
    void say(...(at === 0 ? [prompt('q-intro'), pause(300)] : [pause(250)]), ...asksFor(q))
  }, [at, attempt])

  const answer = (i: number) => {
    if (picked !== undefined) return
    const right = i === q.answer
    setPicked(i)
    setResults((r) => [...r, right])
    if (right) sfx.right()
    else sfx.tryAgain()
    void say(pause(right ? 350 : 450), ...(right ? [prompt(praise()), pause(120)] : []), ...tells(q), pause(right ? 350 : 900)).then((heard) => {
      if (heard) next()
    })
  }
  const next = () => {
    setPicked(undefined)
    setAt((n) => n + 1)
  }

  const right = results.filter(Boolean).length
  const missed = [...new Set(questions.filter((_, i) => results[i] === false).map((x) => x.subject))]
  useEffect(() => {
    if (!q) recordPractice(missed, questions.filter((_, i) => results[i]).map((x) => x.subject))
  }, [q])

  return (
    <div className="screen lesson quiz" style={{ ['--accent' as string]: quiz.color }}>
      <header className="lesson-top">
        <RoundButton label="Leave the test" onClick={leave}>
          <span style={{ color: quiz.color }}>{Icon.back}</span>
        </RoundButton>
        <h1 className="lesson-title">{quiz.title}</h1>
        <div className="page-dots quiz-dots" aria-label={`question ${Math.min(at + 1, 10)} of 10`}>
          {questions.map((_, i) => (
            <span key={i} className={results[i] === undefined ? (i === at ? 'now' : '') : results[i] ? 'right' : 'tried'} />
          ))}
        </div>
      </header>

      <main className="lesson-body">
        {!q ? (
          <WellDone
            id={id}
            stars={right >= 9 ? 3 : right >= 6 ? 2 : 1}
            score={`${right} out of ${questions.length}`}
            missed={missed}
            color={quiz.color}
            onAgain={() => {
              setAt(0)
              setResults([])
              setPicked(undefined)
              setAttempt((n) => n + 1)
            }}
            onBack={leave}
          />
        ) : (
          <div className="activity">
            <AnimatePresence mode="popLayout">
              <motion.div key={`${attempt}-${at}`} className="quiz-ask" initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -80, opacity: 0 }}>
                {q.show ? (
                  <div className="quiz-show">
                    <Face c={q.show} />
                  </div>
                ) : (
                  <RoundButton label="Hear it again" className="round-btn-xl" onClick={() => say(...asksFor(q).slice(1))}>
                    <span style={{ color: quiz.color }}>{Icon.speaker}</span>
                  </RoundButton>
                )}
                <div className="quiz-choices">
                  {q.choices.map((c, i) => (
                    <motion.button
                      key={i}
                      type="button"
                      className={`quiz-choice ${picked !== undefined ? (i === q.answer ? 'quiz-right' : i === picked ? 'quiz-wrong' : 'quiz-other') : ''}`}
                      whileTap={{ scale: 0.94, y: 4 }}
                      animate={picked !== undefined && i === q.answer ? { scale: [1, 1.12, 1.05] } : picked === i ? { x: [0, -10, 10, -6, 6, 0] } : {}}
                      onClick={() => answer(i)}
                      aria-label={c.word?.text ?? c.text}
                    >
                      <Face c={c} />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            <Footer mood={picked === undefined ? (talking ? 'talk' : 'think') : results[at] ? 'cheer' : 'cheerUp'}>
              {picked === undefined ? (
                q.show && (
                  <RoundButton label="Hear the question" onClick={() => say(...asksFor(q))}>
                    <span style={{ color: quiz.color }}>{Icon.speaker}</span>
                  </RoundButton>
                )
              ) : (
                <RoundButton label="Next" color={quiz.color} onClick={next}>
                  <span style={{ color: '#fff' }}>{Icon.next}</span>
                </RoundButton>
              )}
            </Footer>
          </div>
        )}
      </main>
    </div>
  )
}
