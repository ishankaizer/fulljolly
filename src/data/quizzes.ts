import { alphabet } from './alphabet'
import { allLessons, findLesson, lessonWords, trickyThrough } from './course'
import { units, type Vowel, type Word } from './curriculum'
import { shownPart } from './graphemes'
import { allWords, wordByText } from './vocab'

// Tests that mark themselves. Each one is ten short questions made fresh from what the lessons teach, so it can be
// taken again and again. The same questions can be printed as a test paper (screens/Print.tsx).

export type QuizTab = 'abc' | 'sounds' | 'words' | 'sentences'

export interface Quiz {
  id: string
  title: string
  tab: QuizTab
  color: string
  make: () => Question[]
}

/** What one choice shows: a letter or word to read, a picture, or both sides of a pair. */
export interface Choice {
  text?: string
  word?: Word
}

export interface Question {
  /** Which of Pip's lines asks it. */
  ask: 'q-sound' | 'q-word' | 'q-picture' | 'q-read' | 'q-small' | 'q-missing' | 'q-starts' | 'q-sentence' | 'q-rhyme'
  /** Played after the line: a sound or a word. */
  sound?: string
  say?: string
  /** Shown large above the choices. */
  show?: Choice
  choices: Choice[]
  /** Index of the right one. */
  answer: number
  /** What it practises, for the teacher's list: "sound:s", "word:cat", "sentence:…". */
  subject: string
}

const shuffle = <T,>(items: T[]): T[] => {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
const sample = <T,>(items: T[], n: number) => shuffle(items).slice(0, n)
const pictured = (w: Word) => Boolean(w.pic || w.art)

function build(q: Omit<Question, 'choices' | 'answer'>, right: Choice, wrong: Choice[]): Question {
  const choices = shuffle([right, ...wrong])
  return { ...q, choices, answer: choices.indexOf(right) }
}
/** Take from each kind of question in turn until there are ten. */
function ten(...kinds: Question[][]): Question[] {
  const out: Question[] = []
  for (let i = 0; out.length < 10 && i < 10; i++) for (const k of kinds) if (k[i] && out.length < 10) out.push(k[i])
  return shuffle(out)
}

const hearLetter = (pool: string[]) =>
  shuffle(pool).map((l) => build({ ask: 'q-sound', sound: l, subject: `sound:${shownPart(l)}` }, { text: shownPart(l) }, sample(pool.filter((x) => shownPart(x) !== shownPart(l)), 2).map((x) => ({ text: shownPart(x) }))))
/** Same sound, two spellings (c and k): never offer both. */
const twins: Record<string, string> = { c: 'k', k: 'c' }
const letterSounds = (pool: string[]) =>
  shuffle(pool).map((l) => build({ ask: 'q-sound', sound: l, subject: `sound:${l}` }, { text: l }, sample(pool.filter((x) => x !== l && twins[l] !== x), 2).map((x) => ({ text: x }))))
const capitals = (pool: string[]) =>
  shuffle(pool).map((l) => build({ ask: 'q-small', show: { text: l.toUpperCase() }, subject: `sound:${l}` }, { text: l }, sample(pool.filter((x) => x !== l), 2).map((x) => ({ text: x }))))
const startsWith = (pool: string[]) =>
  shuffle(pool.filter((l) => l !== 'x')).map((l) => {
    const words = alphabet.find((p) => p.letter === l)!.words
    const word = wordByText(sample(words, 1)[0])!
    return build({ ask: 'q-starts', show: { word }, say: word.text, subject: `sound:${l}` }, { text: l }, sample(pool.filter((x) => x !== l && twins[l] !== x), 2).map((x) => ({ text: x })))
  })
const others = (w: Word, pool: Word[], n = 2) => sample(pool.filter((x) => x.text !== w.text && pictured(x)), n)
const hearWord = (words: Word[], pool = words) =>
  shuffle(words).map((w) => build({ ask: 'q-word', say: w.text, subject: `word:${w.text}` }, { text: w.text }, others(w, pool).map((x) => ({ text: x.text }))))
const readWord = (words: Word[], pool = words) =>
  shuffle(words.filter(pictured)).map((w) => build({ ask: 'q-read', show: { text: w.text }, subject: `word:${w.text}` }, { word: w }, others(w, pool).map((x) => ({ word: x }))))
const seeWord = (words: Word[], pool = words) =>
  shuffle(words.filter(pictured)).map((w) => build({ ask: 'q-picture', show: { word: w }, subject: `word:${w.text}` }, { text: w.text }, others(w, pool).map((x) => ({ text: x.text }))))
const missingVowel = (words: Word[]) =>
  shuffle(words.filter((w) => w.text.length === 3 && pictured(w))).map((w) => {
    const v = w.text[1]
    // Skip a vowel that would make another real word with a picture we could mean (cat, cut).
    const vowels = [...'aeiou'].filter((x) => x !== v)
    return build({ ask: 'q-missing', show: { word: w, text: `${w.text[0]}_${w.text[2]}` }, say: w.text, subject: `word:${w.text}` }, { text: v }, sample(vowels, 2).map((x) => ({ text: x })))
  })
const rhymes = (vowel: Vowel) => {
  const families = units.find((u) => u.vowel === vowel)!.families
  return shuffle(families).map((f) => {
    const [a, b] = sample(f.words.filter(pictured), 2)
    const wrong = sample(units.flatMap((u) => u.families.filter((x) => x.rime !== f.rime).flatMap((x) => x.words)).filter(pictured), 2)
    return build({ ask: 'q-rhyme', show: { word: a, text: a.text }, say: a.text, subject: `word:${b.text}` }, { word: b, text: b.text }, wrong.map((w) => ({ word: w, text: w.text })))
  })
}

const vowelWords = (v: Vowel) => units.find((u) => u.vowel === v)!.families.flatMap((f) => f.words)
const wordsOf = (ids: string[]) => ids.flatMap((id) => lessonWords(findLesson(id)!.lesson))
const colors: Record<Vowel, string> = { a: '#ff6b5e', e: '#2fb86a', i: '#7c5cff', o: '#2e8bff', u: '#f29a12' }

const letters = (l: string) => l.split('')
const sentencePool = allLessons.flatMap((l) => l.sentences ?? []).filter((s) => s.pics.length)

export const quizzes: Quiz[] = [
  { id: 'quiz-am', title: 'Letters A to M', tab: 'abc', color: '#ff6b5e', make: () => ten(letterSounds(letters('abcdefghijklm')), capitals(letters('abcdefghijklm')), startsWith(letters('abcdefghijklm'))) },
  { id: 'quiz-nz', title: 'Letters N to Z', tab: 'abc', color: '#2e8bff', make: () => ten(letterSounds(letters('nopqrstuvwxyz')), capitals(letters('nopqrstuvwxyz')), startsWith(letters('nopqrstuvwxyz'))) },
  {
    id: 'quiz-pairs',
    title: 'Two letters, one sound',
    tab: 'sounds',
    color: '#17b3a3',
    make: () => ten(hearLetter(['sh', 'ch', 'th', 'ng', 'qu']), hearWord(wordsOf(['l-sh', 'l-ch', 'l-th', 'l-ng'])), readWord(wordsOf(['l-sh', 'l-ch', 'l-th', 'l-ng']))),
  },
  {
    id: 'quiz-teams',
    title: 'Vowel teams',
    tab: 'sounds',
    color: '#7c5cff',
    make: () => ten(hearLetter(['ai', 'ee', 'oa', 'ar', 'or', 'oi', 'igh']), hearWord(wordsOf(['l-ai', 'l-ee', 'l-oa', 'l-oo', 'l-ar', 'l-or', 'l-ow'])), readWord(wordsOf(['l-ai', 'l-ee', 'l-oa', 'l-oo', 'l-ar', 'l-oi', 'l-igh']))),
  },
  ...(['a', 'e', 'i', 'o', 'u'] as Vowel[]).map(
    (v): Quiz => ({
      id: `quiz-${v}`,
      title: `Short ${v} words`,
      tab: 'words',
      color: colors[v],
      make: () => ten(readWord(vowelWords(v)), missingVowel(vowelWords(v)), rhymes(v), hearWord(vowelWords(v)), seeWord(vowelWords(v))),
    }),
  ),
  {
    id: 'quiz-blends',
    title: 'Four-letter words',
    tab: 'words',
    color: '#e85d8f',
    make: () => {
      const words = wordsOf(['p-1', 'p-2', 'p-3', 'p-4', 'p-5', 'p-6', 'p-7', 'p-8'])
      return ten(readWord(words), hearWord(words), seeWord(words))
    },
  },
  {
    id: 'quiz-tricky',
    title: 'Tricky words',
    tab: 'sentences',
    color: '#7c5cff',
    make: () => {
      const all = [...trickyThrough('t-4')].map((t) => ({ text: t }) as Word)
      return shuffle(all)
        .slice(0, 10)
        .map((w) => build({ ask: 'q-word', say: w.text, subject: `word:${w.text}` }, { text: w.text }, sample(all.filter((x) => x.text !== w.text), 2).map((x) => ({ text: x.text }))))
    },
  },
  {
    id: 'quiz-sentences',
    title: 'Read a sentence',
    tab: 'sentences',
    color: '#2fb86a',
    make: () =>
      sample(sentencePool, 10).map((s) => {
        const right = wordByText(s.pics[0])!
        const words = s.text.toLowerCase()
        const wrong = sample(allWords.filter((w) => pictured(w) && !words.includes(w.text) && w.text.length <= 5), 2)
        return build({ ask: 'q-sentence', show: { text: s.text }, subject: `sentence:${s.text}` }, { word: right }, wrong.map((w) => ({ word: w })))
      }),
  },
]

export const findQuiz = (id: string) => quizzes.find((q) => q.id === id)
