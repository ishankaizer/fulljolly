import type { SceneName, Sprite } from '../components/Scene'

// Story books. Each page is one short line and a living picture: a backdrop with things on it that can be
// tapped. The words are ones a child can sound out by that point, plus tricky words learned by sight
// (scripts/check-course.mjs checks every one).

export interface BookPage {
  sentence: string
  scene: SceneName
  sprites: Sprite[]
  /** Leave the backdrop's own sun or moon out, when the page has one of its own. */
  bare?: boolean
}

export type Shelf = 'vowels' | 'more' | 'big'

export interface Book {
  id: string
  title: string
  color: string
  shelf: Shelf
  /** The sounds it practises, shown on the cover. */
  about: string
  pages: BookPage[]
}

export const shelves: { id: Shelf; title: string }[] = [
  { id: 'vowels', title: 'First stories' },
  { id: 'more', title: 'Next stories' },
  { id: 'big', title: 'Big reader stories' },
]

/** A thing in the picture: what it is, where it stands (percent across, percent down to its feet), how tall. */
const s = (pic: string, x: number, y: number, size: number, more: Partial<Sprite> = {}): Sprite => ({ pic, x, y, size, ...more })

export const books: Book[] = [
  {
    id: 'a',
    title: 'The Cat Sat',
    color: '#ff6b5e',
    shelf: 'vowels',
    about: 'a',
    pages: [
      { sentence: 'The cat sat on a mat.', scene: 'room', sprites: [s('art:mat', 46, 95, 40, { say: 'mat' }), s('🐈', 46, 84, 46, { say: 'cat', move: 'breathe' })] },
      { sentence: 'A rat ran to the mat.', scene: 'room', sprites: [s('art:mat', 34, 95, 36, { say: 'mat' }), s('🐈', 34, 84, 40, { say: 'cat' }), s('🐀', 80, 92, 24, { say: 'rat', move: 'run' })] },
      { sentence: 'The cat ran at the rat!', scene: 'garden', sprites: [s('🐈', 66, 92, 44, { say: 'cat', move: 'run' }), s('🐀', 24, 92, 24, { say: 'rat', move: 'run' })] },
      { sentence: 'The rat is in the hat.', scene: 'room', sprites: [s('🐀', 40, 66, 24, { say: 'rat', move: 'peek' }), s('🎩', 40, 92, 38, { say: 'hat', flipY: true }), s('🐈', 80, 92, 34, { say: 'cat' })] },
      { sentence: 'The cat has a nap.', scene: 'night', sprites: [s('🛏️', 50, 94, 54, { say: 'bed' }), s('🐱', 38, 72, 22, { say: 'cat', move: 'breathe' }), s('💤', 54, 48, 18, { say: 'nap', move: 'float' })] },
      { sentence: 'The rat has the mat!', scene: 'room', sprites: [s('art:mat', 50, 95, 44, { say: 'mat' }), s('🐀', 50, 84, 32, { say: 'rat', move: 'hop' })] },
    ],
  },
  {
    id: 'e',
    title: 'Ben and the Hen',
    color: '#2fb86a',
    shelf: 'vowels',
    about: 'e',
    pages: [
      { sentence: 'Ben has a red hen.', scene: 'farm', sprites: [s('art:kid', 34, 95, 54, { say: 'ben' }), s('🐓', 66, 92, 38, { say: 'hen', move: 'breathe' })] },
      { sentence: 'The hen is wet.', scene: 'rain', sprites: [s('🐓', 50, 92, 46, { say: 'hen', move: 'shake' })] },
      { sentence: 'Ben let the hen in.', scene: 'room', sprites: [s('🚪', 26, 88, 60, { say: 'in' }), s('🐓', 50, 93, 34, { say: 'hen', move: 'run', flip: true }), s('art:kid', 78, 95, 57, { say: 'ben' })] },
      { sentence: 'The hen is in the bed!', scene: 'room', sprites: [s('🛏️', 48, 94, 58, { say: 'bed' }), s('🐔', 40, 68, 26, { say: 'hen', move: 'hop' })] },
      { sentence: 'Get up, hen!', scene: 'room', sprites: [s('🛏️', 58, 94, 50, { say: 'bed' }), s('🐓', 58, 66, 30, { say: 'hen', move: 'hop' }), s('art:kid', 20, 95, 60, { say: 'ben' })] },
      { sentence: 'The hen has an egg.', scene: 'farm', sprites: [s('🐓', 38, 92, 42, { say: 'hen' }), s('🥚', 66, 93, 20, { say: 'egg', move: 'hop' })] },
    ],
  },
  {
    id: 'i',
    title: 'The Big Pig',
    color: '#7c5cff',
    shelf: 'vowels',
    about: 'i',
    pages: [
      { sentence: 'The pig is big.', scene: 'farm', sprites: [s('🐖', 50, 92, 60, { say: 'pig', move: 'breathe' })] },
      { sentence: 'The pig can dig.', scene: 'farm', sprites: [s('🐖', 40, 90, 46, { say: 'pig', move: 'shake' }), s('art:dig', 74, 94, 36, { say: 'dig' })] },
      { sentence: 'The pig is in a pit!', scene: 'farm', sprites: [s('🐷', 50, 86, 34, { say: 'pig', move: 'peek' }), s('art:pit', 50, 98, 34, { say: 'pit' })] },
      { sentence: 'Can it get up?', scene: 'farm', sprites: [s('🐷', 50, 84, 30, { say: 'pig', move: 'hop' }), s('art:pit', 50, 98, 34, { say: 'pit' })] },
      { sentence: 'Tim ran to the pig.', scene: 'farm', sprites: [s('🏃🏽', 24, 92, 40, { say: 'tim', move: 'run', flip: true }), s('🐷', 68, 86, 30, { say: 'pig', move: 'peek' }), s('art:pit', 68, 98, 32, { say: 'pit' })] },
      { sentence: 'The big pig is up!', scene: 'garden', sprites: [s('🐖', 44, 92, 52, { say: 'pig', move: 'hop' }), s('art:tim', 80, 95, 51, { say: 'tim', move: 'hop' })] },
    ],
  },
  {
    id: 'o',
    title: 'The Hot Dog',
    color: '#2e8bff',
    shelf: 'vowels',
    about: 'o',
    pages: [
      { sentence: 'The dog is hot.', scene: 'garden', sprites: [s('🐕', 50, 92, 50, { say: 'dog', move: 'breathe' }), s('💧', 72, 50, 14, { say: 'hot', move: 'float' })] },
      { sentence: 'The dog can hop.', scene: 'garden', sprites: [s('🐕', 50, 88, 48, { say: 'dog', move: 'hop' })] },
      { sentence: 'Hop, hop to the log.', scene: 'pond', sprites: [s('🐕', 26, 84, 36, { say: 'dog', move: 'run', flip: true }), s('🪵', 72, 92, 34, { say: 'log' })] },
      { sentence: 'A frog is on the log.', scene: 'pond', sprites: [s('🪵', 50, 95, 46, { say: 'log' }), s('🐸', 50, 73, 28, { say: 'frog', move: 'hop' })] },
      { sentence: 'The dog got wet!', scene: 'pond', sprites: [s('🐕', 50, 94, 44, { say: 'dog', move: 'shake' }), s('💦', 74, 62, 22, { say: 'wet', move: 'float' })] },
      { sentence: 'The dog is not hot.', scene: 'garden', sprites: [s('🐕', 40, 92, 46, { say: 'dog', move: 'hop' }), s('🐸', 74, 92, 24, { say: 'frog', move: 'hop' })] },
    ],
  },
  {
    id: 'u',
    title: 'Bug in a Mug',
    color: '#f29a12',
    shelf: 'vowels',
    about: 'u',
    pages: [
      { sentence: 'The sun is up.', scene: 'garden', bare: true, sprites: [s('🌞', 50, 56, 44, { say: 'sun', move: 'breathe' })] },
      { sentence: 'A bug is on a nut.', scene: 'garden', sprites: [s('🥜', 50, 94, 38, { say: 'nut' }), s('🐞', 50, 64, 24, { say: 'bug', move: 'hop' })] },
      { sentence: 'The bug ran up the mug.', scene: 'room', sprites: [s('☕', 56, 92, 50, { say: 'mug' }), s('🐞', 26, 74, 22, { say: 'bug', move: 'run' })] },
      { sentence: 'It is fun in the mug!', scene: 'room', sprites: [s('🐞', 48, 52, 24, { say: 'bug', move: 'peek' }), s('☕', 50, 92, 54, { say: 'mug' })] },
      { sentence: 'Get up, bug!', scene: 'room', sprites: [s('☕', 34, 92, 40, { say: 'mug' }), s('🐞', 66, 92, 26, { say: 'bug', move: 'shake' })] },
      { sentence: 'The bug has a hug.', scene: 'garden', sprites: [s('🐞', 41, 90, 32, { say: 'bug', move: 'breathe' }), s('🐛', 62, 90, 34, { say: 'bug', move: 'breathe' }), s('❤️', 51, 44, 16, { say: 'hug', move: 'float' })] },
    ],
  },
  {
    id: 'flat-hat',
    title: 'My Flat Hat',
    color: '#e85d8f',
    shelf: 'more',
    about: 'a e i o u',
    pages: [
      { sentence: 'My dog is fat.', scene: 'room', sprites: [s('🐕', 50, 92, 54, { say: 'dog', move: 'breathe' })] },
      { sentence: 'She sat on my hat.', scene: 'room', sprites: [s('🎩', 50, 94, 26, { say: 'hat' }), s('🐕', 50, 76, 48, { say: 'dog' })] },
      { sentence: 'My hat is flat!', scene: 'room', sprites: [s('🎩', 50, 92, 34, { say: 'hat', squash: true }), s('😮', 82, 70, 20, { say: 'flat', move: 'hop' })] },
      { sentence: 'My dog is sad.', scene: 'rain', sprites: [s('🐕', 46, 92, 46, { say: 'dog' }), s('💧', 66, 60, 12, { say: 'sad', move: 'float' })] },
      { sentence: 'I pat my dog.', scene: 'garden', sprites: [s('art:kid', 30, 95, 66, { say: 'I' }), s('🐕', 66, 92, 42, { say: 'dog', move: 'breathe' })] },
      { sentence: 'My dog has a hat!', scene: 'garden', sprites: [s('🐕', 50, 94, 50, { say: 'dog', move: 'hop' }), s('🧢', 38, 54, 18, { say: 'hat', move: 'hop' })] },
    ],
  },
  {
    id: 'fish-shop',
    title: 'The Fish Shop',
    color: '#17b3a3',
    shelf: 'more',
    about: 'sh ch',
    pages: [
      { sentence: 'Dad and I go to the shop.', scene: 'street', sprites: [s('art:dad', 34, 95, 68, { say: 'dad' }), s('art:kid', 54, 95, 48, { say: 'I', move: 'hop' }), s('🏪', 82, 84, 44, { say: 'shop' })] },
      { sentence: 'The shop has fish.', scene: 'room', sprites: [s('🐟', 28, 74, 24, { say: 'fish', move: 'float' }), s('🐠', 52, 60, 24, { say: 'fish', move: 'float' }), s('🐟', 74, 78, 24, { say: 'fish', move: 'float' })] },
      { sentence: 'The fish is in a dish.', scene: 'room', sprites: [s('🍽️', 50, 92, 46, { say: 'dish' }), s('🐟', 50, 80, 24, { say: 'fish', move: 'shake' })] },
      { sentence: 'A cat can see the fish.', scene: 'room', sprites: [s('🐈', 28, 92, 40, { say: 'cat', flip: true }), s('🐟', 72, 84, 26, { say: 'fish', move: 'shake' })] },
      { sentence: 'The cat has the fish!', scene: 'street', sprites: [s('🐈', 52, 92, 46, { say: 'cat', move: 'run' }), s('🐟', 22, 78, 20, { say: 'fish', move: 'run' })] },
      { sentence: 'Dad and I got chips.', scene: 'street', sprites: [s('art:dad', 26, 95, 68, { say: 'dad' }), s('art:kid', 76, 95, 51, { say: 'I' }), s('🍟', 51, 92, 32, { say: 'chips', move: 'hop' })] },
    ],
  },
  {
    id: 'stop-frog',
    title: 'Stop, Frog!',
    color: '#f29a12',
    shelf: 'more',
    about: 'fr tr st sw',
    pages: [
      { sentence: 'The frog is on a truck.', scene: 'street', sprites: [s('🚚', 50, 92, 48, { say: 'truck', move: 'shake' }), s('🐸', 58, 50, 22, { say: 'frog', move: 'hop' })] },
      { sentence: 'Stop, truck, stop!', scene: 'street', sprites: [s('🚚', 64, 92, 44, { say: 'truck', move: 'shake' }), s('🛑', 20, 84, 40, { say: 'stop' })] },
      { sentence: 'The frog can jump.', scene: 'garden', sprites: [s('🐸', 50, 82, 40, { say: 'frog', move: 'hop' })] },
      { sentence: 'It can swim in the pond.', scene: 'pond', sprites: [s('🐸', 50, 92, 34, { say: 'frog', move: 'float' })] },
      { sentence: 'A duck swam with the frog.', scene: 'pond', sprites: [s('🦆', 32, 90, 36, { say: 'duck', move: 'float' }), s('🐸', 68, 92, 28, { say: 'frog', move: 'float' })] },
      { sentence: 'They had fun!', scene: 'pond', sprites: [s('🦆', 34, 88, 36, { say: 'duck', move: 'hop' }), s('🐸', 66, 90, 30, { say: 'frog', move: 'hop' }), s('💦', 50, 60, 18, { say: 'fun', move: 'float' })] },
    ],
  },
  {
    id: 'rain-train',
    title: 'Rain on the Train',
    color: '#2e8bff',
    shelf: 'big',
    about: 'ai ee',
    pages: [
      { sentence: 'We sit on the train.', scene: 'garden', sprites: [s('🚂', 50, 92, 52, { say: 'train', move: 'shake' })] },
      { sentence: 'I can see the rain.', scene: 'rain', sprites: [s('art:kid', 50, 95, 66, { say: 'I' }), s('☂️', 50, 40, 32, { say: 'rain' })] },
      { sentence: 'A sheep is in the rain.', scene: 'rain', sprites: [s('🐑', 50, 92, 46, { say: 'sheep', move: 'shake' })] },
      { sentence: 'The sheep has a green coat!', scene: 'rain', sprites: [s('🐑', 36, 92, 44, { say: 'sheep' }), s('art:greencoat', 70, 90, 38, { say: 'coat', move: 'breathe' })] },
      { sentence: 'The train can stop.', scene: 'garden', sprites: [s('🚂', 36, 92, 46, { say: 'train' }), s('🐑', 80, 92, 32, { say: 'sheep', move: 'hop' })] },
      { sentence: 'The sheep is on the train!', scene: 'garden', sprites: [s('🚂', 50, 94, 52, { say: 'train', move: 'shake' }), s('🐑', 62, 52, 26, { say: 'sheep', move: 'hop' })] },
    ],
  },
  {
    id: 'goat-boat',
    title: 'The Goat in a Boat',
    color: '#7c5cff',
    shelf: 'big',
    about: 'oa oo',
    pages: [
      { sentence: 'The goat is in a boat.', scene: 'sea', sprites: [s('🐐', 46, 72, 32, { say: 'goat', move: 'float' }), s('🛶', 50, 92, 40, { say: 'boat', move: 'float' })] },
      { sentence: 'The moon is up.', scene: 'nightsea', sprites: [s('🌕', 50, 56, 40, { say: 'moon', move: 'breathe' })] },
      { sentence: 'Look at the moon!', scene: 'nightsea', sprites: [s('🌕', 74, 40, 28, { say: 'moon', move: 'breathe' }), s('🐐', 36, 74, 30, { say: 'goat', move: 'float' }), s('🛶', 40, 92, 38, { say: 'boat', move: 'float' })] },
      { sentence: 'The goat has a spoon.', scene: 'nightsea', sprites: [s('🐐', 38, 82, 42, { say: 'goat' }), s('🥄', 72, 80, 34, { say: 'spoon', move: 'shake' })] },
      { sentence: 'It is good food!', scene: 'nightsea', sprites: [s('🍲', 50, 90, 40, { say: 'food', move: 'breathe' }), s('🐐', 22, 88, 34, { say: 'goat' })] },
      { sentence: 'The goat can sleep.', scene: 'nightsea', sprites: [s('🐐', 46, 72, 32, { say: 'goat', move: 'breathe' }), s('🛶', 50, 92, 40, { say: 'boat', move: 'float' }), s('💤', 68, 40, 16, { say: 'sleep', move: 'float' })] },
    ],
  },
  {
    id: 'cow-town',
    title: 'The Cow in the Car',
    color: '#2fb86a',
    shelf: 'big',
    about: 'ow ar ou',
    pages: [
      { sentence: 'The cow has a car.', scene: 'farm', sprites: [s('🐄', 32, 92, 46, { say: 'cow' }), s('🚗', 72, 92, 38, { say: 'car', move: 'shake' })] },
      { sentence: 'The car is on the road.', scene: 'street', sprites: [s('🚗', 50, 92, 44, { say: 'car', move: 'run' })] },
      { sentence: 'She can see an owl.', scene: 'garden', sprites: [s('🐄', 28, 92, 42, { say: 'cow', flip: true }), s('🦉', 74, 74, 32, { say: 'owl', move: 'hop' })] },
      { sentence: 'The owl has a crown.', scene: 'garden', sprites: [s('🦉', 50, 92, 46, { say: 'owl', move: 'breathe' }), s('👑', 50, 47, 18, { say: 'crown', move: 'hop' })] },
      { sentence: 'The cow and the owl shout.', scene: 'garden', sprites: [s('🐄', 30, 92, 44, { say: 'cow', move: 'shake' }), s('🦉', 72, 90, 32, { say: 'owl', move: 'shake' })] },
      { sentence: 'They play in the park.', scene: 'garden', sprites: [s('🐄', 28, 92, 42, { say: 'cow', move: 'hop' }), s('🦉', 56, 92, 28, { say: 'owl', move: 'hop' }), s('🛝', 82, 90, 44, { say: 'park' })] },
    ],
  },
  {
    id: 'good-night',
    title: 'Good Night',
    color: '#1f3a6e',
    shelf: 'big',
    about: 'igh ay ea',
    pages: [
      { sentence: 'It is night.', scene: 'night', sprites: [s('🏠', 50, 92, 54, { say: 'night' })] },
      { sentence: 'The stars are high.', scene: 'night', sprites: [s('⭐', 28, 50, 22, { say: 'star', move: 'breathe' }), s('⭐', 52, 36, 26, { say: 'star', move: 'breathe' }), s('⭐', 76, 54, 20, { say: 'star', move: 'breathe' })] },
      { sentence: 'I drink my milk.', scene: 'room', sprites: [s('art:kid', 34, 95, 66, { say: 'I' }), s('🥛', 68, 92, 34, { say: 'milk', move: 'shake' })] },
      { sentence: 'I brush my teeth.', scene: 'room', sprites: [s('art:kid', 34, 95, 66, { say: 'I' }), s('🪥', 72, 86, 36, { say: 'brush', move: 'shake' })] },
      { sentence: 'I hug my toy.', scene: 'night', sprites: [s('art:kid', 38, 95, 66, { say: 'I' }), s('🧸', 66, 92, 34, { say: 'toy', move: 'breathe' })] },
      { sentence: 'Good night, moon!', scene: 'night', bare: true, sprites: [s('🌕', 72, 42, 30, { say: 'moon', move: 'breathe' }), s('🛏️', 36, 94, 48, { say: 'bed' }), s('💤', 48, 54, 16, { say: 'sleep', move: 'float' })] },
    ],
  },
]

export const findBook = (id: string) => books.find((b) => b.id === id)

/** The separate words of a sentence, without punctuation. */
export const tokens = (sentence: string) => sentence.replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean)

const lower = (w: string) => (w === 'I' ? 'I' : w.toLowerCase())

/** Every word used in the books (lower case), for the recording studio. */
export const readerWords = [...new Set(books.flatMap((b) => b.pages.flatMap((p) => tokens(p.sentence).map(lower))))]
