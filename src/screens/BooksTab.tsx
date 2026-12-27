import { motion } from 'framer-motion'
import { books, shelves } from '../data/books'
import { go } from '../lib/router'
import { loadProgress } from '../lib/settings'
import { Stars } from '../components/ui'
import { Scene } from '../components/Scene'
import { TabShell } from '../components/TabShell'

/** Stories tab, under the reading tree: shelves of short picture stories made only of words the child can read. */
export function BooksTab() {
  const progress = loadProgress()
  const next = books.find((b) => !progress[`book-${b.id}`]) ?? books[0]
  return (
    <TabShell
      tab="books"
      title="Stories"
      line="Snuggle up! I saved you a good story."
      hello="tab-books"
      action={{ face: next.title, label: `Read ${next.title}`, onClick: () => go(`/book/${next.id}`) }}
    >
      <main>
        {shelves.map((shelf) => (
          <section key={shelf.id} className="block">
            <h2 className="block-title">{shelf.title}</h2>
            <div className="shelf">
              {books
                .filter((b) => b.shelf === shelf.id)
                .map((book, i) => (
                  <motion.button
                    key={book.id}
                    type="button"
                    className="book-cover"
                    style={{ ['--accent' as string]: book.color }}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.05 + i * 0.06, type: 'spring', stiffness: 220, damping: 17 }}
                    whileTap={{ scale: 0.95, rotate: -2 }}
                    onClick={() => go(`/book/${book.id}`)}
                    aria-label={book.title}
                  >
                    <span className="book-cover-pic">
                      <Scene name={book.pages[0].scene} sprites={book.pages[0].sprites} bare={book.pages[0].bare} still />
                    </span>
                    <span className="book-cover-title">{book.title}</span>
                    <span className="book-cover-foot">
                      <i>{book.about}</i>
                      <Stars count={progress[`book-${book.id}`] ?? 0} size={16} />
                    </span>
                  </motion.button>
                ))}
            </div>
            <span className="shelf-board" aria-hidden />
          </section>
        ))}
      </main>
    </TabShell>
  )
}
