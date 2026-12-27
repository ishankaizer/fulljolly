import { currentProfile, loadProgress, read, saveStars, write } from './settings'

// What keeps a child coming back: a small plan for today, a count of days played in a row, and a sticker each time
// something is finished. All of it is kept per child on the device. Nothing is ever taken away.

/** Stickers in the order they are won. Each is a picture from the set. */
export const stickers = [
  '🦋', '🐢', '🌈', '🚀', '🦄', '🍓', '🐬', '🎈', '🦖', '🍦', '🐝', '⛵', '🦊', '🌻', '🎂', '🐘', '🚂', '🍉', '🦜', '🏰',
  '🐧', '🍄', '🎁', '🐠', '🚁', '🍩', '🦁', '🪁', '🐳', '🌵', '🎨', '🐨', '🛸', '🍒', '🦩', '🥁', '🐙', '🏆', '👑', '💎',
]

export interface Placed {
  pic: string
  /** Middle, as a percentage across and down the scene. */
  x: number
  y: number
}
interface Book {
  owned: number
  placed: Placed[]
}

export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const bookKey = (id: string) => `word-nest:stickers:${id}`
const daysKey = (id: string) => `word-nest:days:${id}`

export const stickerBook = (id = currentProfile().id): Book => read<Book>(bookKey(id), { owned: 0, placed: [] })
export const savePlaced = (placed: Placed[]) => write(bookKey(currentProfile().id), { ...stickerBook(), placed })

interface Days {
  /** Every day something was finished. */
  played: string[]
  /** What was finished today, by progress id. */
  date: string
  done: string[]
}
export function days(id = currentProfile().id): Days {
  const d = read<Days>(daysKey(id), { played: [], date: today(), done: [] })
  return d.date === today() ? d : { ...d, date: today(), done: [] }
}

/** Days in a row, counting today if something has been finished, and still standing if today has not been played yet. */
export function dayStreak(id = currentProfile().id): number {
  const played = new Set(days(id).played)
  const day = new Date()
  if (!played.has(today(day))) day.setDate(day.getDate() - 1)
  let n = 0
  while (played.has(today(day))) {
    n++
    day.setDate(day.getDate() - 1)
  }
  return n
}

/**
 * Something was finished: keep the stars, count the day, and hand over a sticker. The first time each day that a
 * thing is finished wins one, so practising again tomorrow is worth it. Returns the new sticker, if there was one.
 */
export function finish(progressId: string, stars: number): string | undefined {
  saveStars(progressId, stars)
  const id = currentProfile().id
  const d = days(id)
  const again = d.done.includes(progressId)
  if (!again) d.done.push(progressId)
  if (!d.played.includes(d.date)) d.played = [...d.played, d.date].slice(-400)
  write(daysKey(id), d)
  const book = stickerBook(id)
  if (again || book.owned >= stickers.length) return undefined
  write(bookKey(id), { ...book, owned: book.owned + 1 })
  return stickers[book.owned]
}

export const starTotal = () => Object.values(loadProgress()).reduce((a, b) => a + b, 0)
