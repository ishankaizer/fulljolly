import { findAlphabetPage, alphabet } from '../data/alphabet'
import { getReturnTo } from '../lib/teacher'
import { go } from '../lib/router'
import { Icon, RoundButton } from '../components/ui'
import { MeetLetter, WordWall, WriteLetter } from '../components/LetterWork'
import { colorForLetter } from './AlphabetHome'

/** One letter's page: capital and small, how to write them, a go at tracing, and words that start with the sound. */
export function AlphabetPage({ letter }: { letter: string }) {
  const page = findAlphabetPage(letter)!
  const color = colorForLetter(letter)
  const at = alphabet.findIndex((p) => p.letter === letter)
  const side = (step: number) => {
    const to = alphabet[at + step]
    return to ? (
      <button type="button" className="abc-turn" style={{ ['--accent' as string]: colorForLetter(to.letter) }} onClick={() => go(`/alphabet/${to.letter}`)} aria-label={`Letter ${to.letter.toUpperCase()}`}>
        {step < 0 && Icon.back}
        {to.letter.toUpperCase()}
        {to.letter}
        {step > 0 && Icon.next}
      </button>
    ) : null
  }

  return (
    <div className="screen abc-page" style={{ ['--accent' as string]: color }}>
      <header className="lesson-top">
        <RoundButton label="Back to A to Z" onClick={() => go(getReturnTo() || '/')}>
          <span style={{ color }}>{Icon.back}</span>
        </RoundButton>
        <nav className="abc-nav" aria-label="Other letters">
          {side(-1)}
          {side(1)}
        </nav>
      </header>
      <main className="abc-stack">
        <MeetLetter letter={letter} keyword={page.words[0]} />
        <WriteLetter letter={letter} color={color} progressId={`abc-${letter}`} />
        <WordWall letter={letter} words={page.words} note={page.note} />
      </main>
    </div>
  )
}
