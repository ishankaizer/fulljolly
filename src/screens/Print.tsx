import { useMemo } from 'react'
import { findAlphabetPage } from '../data/alphabet'
import { findFamily, type Word } from '../data/curriculum'
import { GLYPH_H, LINES, strokes } from '../data/glyphs'
import { findQuiz, type Choice, type Question } from '../data/quizzes'
import { recordItems } from '../data/recordingList'
import { wordByText } from '../data/vocab'
import { go } from '../lib/router'
import { getProfiles, progressFor } from '../lib/settings'
import { Drawing, Icon, hasPicture, shuffle } from '../components/ui'
import { Pip } from '../components/Pip'

// Sheets for paper, made from the same letters, words and questions as the lessons. Styles are in print.css.

/** How far each letter reaches, so written words sit together like handwriting instead of one letter to a box. */
const reach = (l: string) => {
  let at = 0
  const xs: number[] = []
  for (const d of strokes[l] ?? [])
    for (const [, c, nums] of d.matchAll(/([MLHVCQZ])([^MLHVCQZ]*)/gi)) {
      const n = (nums.match(/-?[\d.]+/g) ?? []).map(Number)
      if (c === 'H') xs.push(...n)
      else if (c !== 'V') n.forEach((v, i) => i % 2 === 0 && xs.push(v))
      at = xs[xs.length - 1] ?? at
    }
  return xs.length ? [Math.min(...xs), Math.max(...xs)] : [30, 60]
}

/** One line of handwriting paper with dotted letters to go over. `solid` letters are printed dark, as the example. */
function TraceLine({ text, repeat = 1, solid = 0, height = 84 }: { text: string; repeat?: number; solid?: number; height?: number }) {
  const W = (178 / (height / 3.78)) * GLYPH_H // the line is as wide as the page, whatever its height
  let x = 6
  const parts: { l: string; dx: number; i: number }[] = []
  for (let r = 0; r < repeat; r++) {
    for (const l of text) {
      if (l === ' ') {
        x += 34
        continue
      }
      const [a, b] = reach(l)
      if (x + b - a > W) break
      parts.push({ l, dx: x - a, i: r })
      x += b - a + (text.length > 1 ? 13 : 30)
    }
    x += text.length > 1 ? 40 : 12
  }
  return (
    <svg className="trace-line" viewBox={`0 0 ${W} ${GLYPH_H}`} aria-label={text}>
      {[LINES.top, LINES.middle, LINES.base, LINES.bottom].map((y, i) => (
        <path key={y} d={`M0 ${y}H${W}`} stroke={i === 2 ? '#5b87b0' : '#a9c6e0'} strokeWidth={i === 2 ? 1.4 : 0.9} strokeDasharray={i % 2 ? '4 4' : undefined} />
      ))}
      {parts.map((p, i) => (
        <g key={i} transform={`translate(${p.dx} 0)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {(strokes[p.l] ?? []).map((d) => (
            <path key={d} d={d} stroke={p.i < solid ? '#1c2b4f' : '#8b97ab'} strokeWidth={p.i < solid ? 6 : 3.4} strokeDasharray={p.i < solid ? undefined : '0.1 7'} />
          ))}
        </g>
      ))}
    </svg>
  )
}

function Sheet({ title, name = true, children }: { title: string; name?: boolean; children: React.ReactNode }) {
  return (
    <section className="sheet">
      <header>
        <img src="/brand/school.png" alt="" />
        <h1>{title}</h1>
        <img src="/brand/learning-circle.png" alt="" />
      </header>
      {name && (
        <p className="sheet-name">
          <span>Name</span>
          <span>Date</span>
        </p>
      )}
      {children}
    </section>
  )
}

const Pictures = ({ words, blank }: { words: Word[]; blank?: (w: Word) => string }) => (
  <div className="sheet-pics">
    {words.map((w) => (
      <figure key={w.text}>
        <span>
          <Drawing word={w} size="100%" />
        </span>
        <figcaption>{blank ? blank(w) : w.text}</figcaption>
      </figure>
    ))}
  </div>
)

function LetterSheet({ letter }: { letter: string }) {
  const page = findAlphabetPage(letter)
  if (!page) return null
  const up = letter.toUpperCase()
  const words = page.words.map((t) => wordByText(t)!).slice(0, 4)
  return (
    <Sheet title={`${up}${letter} is for ${words[0].text}`}>
      <p className="sheet-do">Say the sound. Go over the dots.</p>
      <TraceLine text={up} repeat={9} solid={1} />
      <TraceLine text={up} repeat={9} />
      <TraceLine text={letter} repeat={12} solid={1} />
      <TraceLine text={letter} repeat={12} />
      <TraceLine text={letter} repeat={3} />
      <p className="sheet-do">Write the first letter. Then read the word.</p>
      <Pictures words={words} blank={(w) => (letter === 'x' ? w.text.replace('x', '__') : `__${w.text.slice(1)}`)} />
      <TraceLine text={words.find((w) => w.text.length <= 6)?.text ?? words[0].text} repeat={3} />
    </Sheet>
  )
}

function FamilySheet({ id }: { id: string }) {
  const found = findFamily(id)
  const words = useMemo(() => shuffle((found?.family.words ?? []).filter(hasPicture)), [id])
  if (!found) return null
  const { rime, line } = found.family
  const some = words.slice(0, 4)
  const mixed = useMemo(() => shuffle(some), [id])
  return (
    <Sheet title={`The -${rime} family`}>
      <p className="sheet-do">Write the first letter of each word.</p>
      <Pictures words={some} blank={() => `__${rime}`} />
      <p className="sheet-do">Draw a line from the word to its picture.</p>
      <div className="sheet-match">
        {some.map((w, i) => (
          <div key={w.text}>
            <b>{w.text}</b>
            <i />
            <i />
            <span>
              <Drawing word={mixed[i]} size="100%" />
            </span>
          </div>
        ))}
      </div>
      <p className="sheet-do">Read the line. Go over it, then write it yourself.</p>
      <TraceLine text={line.replace(/[^A-Za-z ]/g, '')} height={52} />
      <TraceLine text="" height={52} />
      <TraceLine text="" height={52} />
    </Sheet>
  )
}

const asks: Record<Question['ask'], (q: Question) => string> = {
  'q-sound': () => 'Listen. Circle the letters that make the sound.',
  'q-word': () => 'Listen. Circle the word.',
  'q-picture': () => 'Circle the word for the picture.',
  'q-read': () => 'Read the word. Circle its picture.',
  'q-small': () => 'Circle the small letter.',
  'q-missing': () => 'Circle the missing letter.',
  'q-starts': () => 'Circle the letter it starts with.',
  'q-sentence': () => 'Read the sentence. Circle its picture.',
  'q-rhyme': () => 'Circle the one that rhymes.',
}

/** A sound with a word that has it, for whoever reads the test out: /sh/ as in ship. */
const spoken = (id: string) => {
  const item = recordItems.find((r) => r.key === `sounds/${id}`)
  return `/${item?.name ?? id}/${item?.keyword ? ` as in ${item.keyword.text}` : ''}`
}

const Face = ({ c }: { c: Choice }) => (
  <>
    {c.word && (
      <span className="test-pic">
        <Drawing word={c.word} size="100%" />
      </span>
    )}
    {c.text && <b>{c.text}</b>}
  </>
)

function TestSheet({ id }: { id: string }) {
  const quiz = findQuiz(id)
  const questions = useMemo(() => quiz?.make() ?? [], [id])
  if (!quiz) return null
  return (
    <>
      <Sheet title={quiz.title}>
        <ol className="test">
          {questions.map((q, i) => (
            <li key={i}>
              <span className="test-ask">{asks[q.ask](q)}</span>
              <span className={`test-show ${(q.show?.text?.length ?? 0) > 12 ? 'test-show-long' : ''}`}>{q.show ? <Face c={q.show} /> : Icon.speaker}</span>
              <span className="test-choices">
                {q.choices.map((c, j) => (
                  <i key={j}>
                    <Face c={c} />
                  </i>
                ))}
              </span>
            </li>
          ))}
        </ol>
        <p className="test-score">Score: ____ out of 10</p>
      </Sheet>
      <Sheet title={`${quiz.title}: for the teacher`} name={false}>
        <p className="sheet-do">For the questions with a speaker, say the sound or the word out loud, twice.</p>
        <ol className="test-key">
          {questions.map((q, i) => (
            <li key={i}>
              {q.sound || (q.say && !q.show) ? (
                <>
                  {q.sound ? `Make the sound ${spoken(q.sound)}.` : `Say “${q.say}”.`}{' '}
                </>
              ) : null}
              Answer: <b>{q.choices[q.answer].text ?? q.choices[q.answer].word?.text}</b>
            </li>
          ))}
        </ol>
      </Sheet>
    </>
  )
}

function Certificate({ id }: { id: string }) {
  const child = getProfiles().find((p) => p.id === id)
  if (!child) return null
  const stars = Object.values(progressFor(id)).reduce((a, b) => a + b, 0)
  return (
    <section className="sheet certificate">
      <img src="/brand/school.png" alt="Yellow House Foundation School" />
      <h1>Super Reader</h1>
      <p>This certificate is for</p>
      <h2>{child.name}</h2>
      <p>
        who has earned <b>{stars} stars</b> for learning sounds and reading words.
      </p>
      <Pip mood="proud" size={150} />
      <p className="sheet-name">
        <span>Teacher</span>
        <span>Date</span>
      </p>
      <img className="certificate-circle" src="/brand/learning-circle.png" alt="Learning Circle" />
    </section>
  )
}

export function Print({ kind, id }: { kind: string; id: string }) {
  const words = decodeURIComponent(id).split('-').filter(Boolean)
  return (
    <div className="screen grown-ups print-page">
      <header className="lesson-top no-print">
        <button type="button" className="text-btn" onClick={() => go('/teacher/print')}>
          {Icon.back} Back
        </button>
        <button type="button" className="text-btn big keep" onClick={() => window.print()}>
          {Icon.print} Print or save as PDF
        </button>
      </header>
      {/* A4 at its real size, made smaller to fit a phone's screen; printing always uses the real size. */}
      <div className="sheets" style={{ zoom: Math.min(1, (window.innerWidth - 32) / 794) }}>
      {kind === 'letter' && <LetterSheet letter={id} />}
      {kind === 'family' && <FamilySheet key={id} id={id} />}
      {kind === 'test' && <TestSheet key={id} id={id} />}
      {kind === 'certificate' && <Certificate id={id} />}
      {kind === 'words' && (
        <Sheet title="Trace and write">
          <p className="sheet-do">Go over the dots. Then write it yourself.</p>
          {words.map((w) => (
            <div key={w}>
              <TraceLine text={w} repeat={words.length > 3 ? 4 : 3} solid={1} />
              {words.length <= 3 && <TraceLine text={w} repeat={4} />}
              <TraceLine text="" />
              {words.length <= 2 && <TraceLine text="" />}
              {words.length === 1 && <TraceLine text="" />}
            </div>
          ))}
        </Sheet>
      )}
      </div>
    </div>
  )
}
