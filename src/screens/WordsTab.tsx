import { motion } from 'framer-motion'
import { allLessons } from '../data/course'
import { familyId, units } from '../data/curriculum'
import { go } from '../lib/router'
import { loadProgress } from '../lib/settings'
import { Drawing, Stars, hasPicture, vowelColor } from '../components/ui'
import { GroupGrid } from '../components/GroupGrid'
import { QuizRow } from '../components/QuizRow'
import { TabShell } from '../components/TabShell'

/** Words tab, in the town: a carriage for each vowel's word families, then longer words, tricky words and sentences. */
export function WordsTab() {
  const progress = loadProgress()
  const families = units.flatMap((u) => u.families.map((f) => ({ id: familyId(u.vowel, f.rime), face: `-${f.rime}` })))
  const next =
    families.find((f) => !progress[f.id]) ??
    allLessons.filter((l) => l.kind !== 'sound').map((l) => ({ id: l.id, face: l.label.split(' ')[0] })).find((l) => !progress[l.id]) ??
    families[0]
  return (
    <TabShell
      tab="words"
      title="Words"
      line="All aboard the word train! Let us read."
      hello="tab-words"
      action={{ face: next.face, label: `Play the next words, ${next.face}`, onClick: () => go(`/lesson/${next.id}`) }}
    >
      <main className="block">
        <h2 className="block-title">Three-letter words</h2>
        <div className="carriages">
          {units.map((unit, i) => {
            const ids = unit.families.map((f) => familyId(unit.vowel, f.rime))
            const stars = ids.reduce((sum, id) => sum + (progress[id] ?? 0), 0)
            return (
              <motion.button
                key={unit.vowel}
                type="button"
                className="carriage"
                style={{ ['--accent' as string]: vowelColor[unit.vowel] }}
                initial={{ x: 80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.05 + i * 0.07, type: 'spring', stiffness: 170, damping: 16 }}
                whileTap={{ scale: 0.96, y: 4 }}
                onClick={() => go(`/vowel/${unit.vowel}`)}
                aria-label={`Words with ${unit.vowel}`}
              >
                <span className="carriage-letter">{unit.vowel}</span>
                <span className="carriage-window">
                  {unit.families.slice(0, 3).map((f) => {
                    const w = f.words.find(hasPicture)!
                    return (
                      <span key={f.rime}>
                        <Drawing word={w} size="100%" />
                      </span>
                    )
                  })}
                </span>
                <span className="carriage-chips">
                  {unit.families.map((f, j) => (
                    <i key={f.rime} className={progress[ids[j]] ? 'chip-done' : ''}>
                      {f.rime}
                    </i>
                  ))}
                </span>
                <Stars count={Math.round(stars / ids.length)} size={20} />
                <span className="carriage-wheels" aria-hidden />
              </motion.button>
            )
          })}
        </div>
      </main>
      <GroupGrid tab="words" />
      <GroupGrid tab="sentences" />
      <QuizRow tabs={['words', 'sentences']} />
    </TabShell>
  )
}
