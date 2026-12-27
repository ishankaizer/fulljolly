import { useState } from 'react'
import { go, useRoute } from './lib/router'
import { parseWork, useTeacher } from './lib/teacher'
import { PinPad } from './components/PinPad'
import { TeacherBar } from './components/TeacherBar'
import { WorkPage } from './screens/WorkPage'
import { Home } from './screens/Home'
import { AlphabetHome } from './screens/AlphabetHome'
import { AlphabetPage } from './screens/AlphabetPage'
import { findAlphabetPage } from './data/alphabet'
import { VowelScreen } from './screens/VowelScreen'
import { Lesson, isLessonId } from './screens/Lesson'
import { Teacher } from './screens/Teacher'
import { Studio } from './screens/Studio'
import { Print } from './screens/Print'
import { Plan } from './screens/Plan'
import { WordsTab } from './screens/WordsTab'
import { GamesTab } from './screens/GamesTab'
import { BooksTab } from './screens/BooksTab'
import { BookScreen } from './screens/BookScreen'
import { findBook } from './data/books'
import { Hills } from './components/World'
import { ShowScreen } from './screens/ShowScreen'
import { QuizScreen } from './screens/QuizScreen'
import { StickerScreen } from './screens/StickerScreen'
import { PlayScreen } from './games/PlayScreen'
import { findQuiz } from './data/quizzes'
import { findGame } from './data/games'
import { RecordDock } from './components/RecordDock'
import type { Vowel } from './data/curriculum'

export function App() {
  const [page, param, rest = ''] = useRoute()
  const teacher = useTeacher()
  const [, setUnlocked] = useState(0)
  const desk = ['teacher', 'grown-ups', 'studio', 'plan', 'print'].includes(page ?? '')

  let screen
  let tab = false
  if (page === 'vowel' && param && 'aeiou'.includes(param)) screen = <VowelScreen key={param} vowel={param as Vowel} />
  else if (page === 'lesson' && param && isLessonId(param)) screen = <Lesson key={param} id={param} />
  else if (desk && !teacher) screen = <PinPad onPass={() => setUnlocked((n) => n + 1)} onCancel={() => go('/')} />
  else if (page === 'teacher' || page === 'grown-ups') screen = <Teacher start={param} />
  else if (page === 'studio') screen = <Studio />
  else if (page === 'plan') screen = <Plan />
  else if (page === 'print' && param) screen = <Print kind={param} id={rest} />
  else if (page === 'work' && param && parseWork(param)) screen = <WorkPage key={param} code={param} work={parseWork(param)!} />
  else if (page === 'words') [screen, tab] = [<WordsTab />, true]
  else if (page === 'sentences') [screen, tab] = [<WordsTab />, true]
  else if (page === 'sounds') [screen, tab] = [<Home />, true]
  else if (page === 'alphabet' && param && findAlphabetPage(param)) screen = <AlphabetPage key={param} letter={param} />
  else if (page === 'games') [screen, tab] = [<GamesTab />, true]
  else if (page === 'books') [screen, tab] = [<BooksTab />, true]
  else if (page === 'book' && param && findBook(param)) screen = <BookScreen key={param} id={param} />
  else if (page === 'show') screen = <ShowScreen />
  else if (page === 'quiz' && param && findQuiz(param)) screen = <QuizScreen key={param} id={param} />
  else if (page === 'play' && param && findGame(`play-${param}`)) screen = <PlayScreen key={param} id={param} />
  else if (page === 'stickers') screen = <StickerScreen />
  else {
    screen = <AlphabetHome />
    tab = true
  }

  return (
    <>
      {!tab && <Hills dusk={page === 'show'} />}
      {teacher && <TeacherBar route={`/${[page, param].filter(Boolean).join('/')}`} />}
      {screen}
      {teacher && !desk && !tab && <RecordDock />}
    </>
  )
}
