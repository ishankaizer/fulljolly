import { soundLessons } from '../data/course'
import { go } from '../lib/router'
import { loadProgress } from '../lib/settings'
import { GroupGrid } from '../components/GroupGrid'
import { QuizRow } from '../components/QuizRow'
import { TabShell } from '../components/TabShell'
import { ShowCard } from './AlphabetHome'

/** Sounds tab, by the pond: a lesson for every sound, in the order they are learned. */
export function Home() {
  const progress = loadProgress()
  const next = soundLessons.find((l) => !progress[l.id]) ?? soundLessons[0]
  return (
    <TabShell
      tab="sounds"
      title="Sounds"
      line="Shh, listen! What sound comes next?"
      hello="tab-sounds"
      action={{ face: next.label, label: `Play the lesson for ${next.label}`, onClick: () => go(`/lesson/${next.id}`) }}
    >
      <GroupGrid tab="sounds" />
      <ShowCard />
      <QuizRow tabs={['sounds']} />
    </TabShell>
  )
}
