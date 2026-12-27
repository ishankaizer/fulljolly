import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { findBook, tokens } from '../data/books'
import { trickyList } from '../data/vocab'
import { cheerLine } from '../data/prompts'
import { pause, prompt, sentence, sfx, word } from '../lib/audio'
import { getReturnTo } from '../lib/teacher'
import { go } from '../lib/router'
import { finish } from '../lib/rewards'
import { useVoice } from '../lib/useVoice'
import { Confetti, Icon, RoundButton, fit } from '../components/ui'
import { NewSticker } from '../components/NewSticker'
import { Pip } from '../components/Pip'
import { Scene } from '../components/Scene'

/** A picture story. Each page is read aloud with its words lighting up; everything in the picture can be tapped. */
export function BookScreen({ id }: { id: string }) {
  const book = findBook(id)!
  const [page, setPage] = useState(0)
  const [dir, setDir] = useState(1)
  const [active, setActive] = useState(-1)
  const [theEnd, setTheEnd] = useState(false)
  const [sticker, setSticker] = useState<string>()
  const { talking, say } = useVoice()
  const last = page === book.pages.length - 1
  const current = book.pages[page]
  const words = tokens(current.sentence)
  const stop = current.sentence.match(/[.!?]$/)?.[0]
  const leave = () => go(getReturnTo() || '/books')

  const readAloud = () => say(sentence(current.sentence, setActive))
  useEffect(() => {
    setActive(-1)
    // Read each new page to the child, so they can follow along with the words.
    if (!theEnd) void say(pause(450), sentence(current.sentence, setActive))
  }, [page, theEnd])

  const turn = (by: number) => {
    sfx.page()
    setDir(by)
    if (by > 0 && last) {
      const won = finish(`book-${book.id}`, 3)
      setSticker(won)
      setTheEnd(true)
      window.setTimeout(sfx.cheer, 200)
      window.setTimeout(() => void say(prompt('the-end'), pause(200), prompt(won ? 'new-sticker' : cheerLine())), 60)
      return
    }
    setPage((p) => Math.max(0, Math.min(book.pages.length - 1, p + by)))
  }

  return (
    <div className="screen lesson story" style={{ ['--accent' as string]: book.color }}>
      <header className="lesson-top">
        <RoundButton label="Back to the stories" onClick={leave}>
          <span style={{ color: book.color }}>{Icon.back}</span>
        </RoundButton>
        <h1 className="lesson-title">{book.title}</h1>
        <div className="page-dots" aria-label={`page ${page + 1} of ${book.pages.length}`}>
          {book.pages.map((_, i) => (
            <span key={i} className={theEnd || i <= page ? 'on' : ''} />
          ))}
        </div>
      </header>

      <main className="lesson-body">
        {theEnd ? (
          <div className="activity done">
            <Confetti pieces={60} />
            <Pip mood="cheer" size={fit(180, 0.26)} />
            <p className="book-end">The end</p>
            {sticker && <NewSticker pic={sticker} />}
            <div className="done-actions">
              <RoundButton label="Read it again" onClick={() => { setTheEnd(false); setPage(0) }}>
                <span style={{ color: book.color }}>{Icon.again}</span>
              </RoundButton>
              <RoundButton label="Back to the stories" color={book.color} onClick={leave}>
                <span style={{ color: '#fff' }}>{Icon.home}</span>
              </RoundButton>
            </div>
          </div>
        ) : (
          <div className="story-page">
            <div className="story-picture">
              <AnimatePresence initial={false} custom={dir}>
                <motion.div
                  key={page}
                  className="story-leaf"
                  initial={{ x: dir > 0 ? '100%' : '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: dir > 0 ? '-40%' : '40%', opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 170, damping: 24 }}
                >
                  <Scene
                    name={current.scene}
                    sprites={current.sprites}
                    bare={current.bare}
                    onTap={(t) => {
                      sfx.boing()
                      void say(pause(120), word(t))
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="story-text">
              <RoundButton label="Previous page" onClick={() => turn(-1)} className={page === 0 ? 'round-btn-hidden' : ''}>
                <span style={{ color: book.color, display: 'inline-flex' }}>{Icon.back}</span>
              </RoundButton>
              <p className="book-sentence">
                {words.map((w, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`book-word ${trickyList.includes(w === 'I' ? w : w.toLowerCase()) ? 'book-word-tricky' : ''} ${active === i ? 'book-word-active' : ''}`}
                    onClick={() => say(word(w === 'I' ? 'I' : w.toLowerCase()))}
                  >
                    {w}
                    {i === words.length - 1 && <span className="book-stop">{stop}</span>}
                  </button>
                ))}
              </p>
              <div className="story-actions">
                <RoundButton label="Read to me" onClick={() => void readAloud()}>
                  <span style={{ color: book.color }}>{Icon.speaker}</span>
                </RoundButton>
                <RoundButton label={last ? 'Finish' : 'Next page'} color={book.color} onClick={() => turn(1)} pulse={!talking}>
                  <span style={{ color: '#fff' }}>{Icon.next}</span>
                </RoundButton>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
