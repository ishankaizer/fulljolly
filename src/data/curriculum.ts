// All lesson content lives here. To change what the children learn, edit this file:
// add or remove a word, add a new family, or swap a picture. No other code needs to change.
//
// Each word family is a group of words that share an ending ("rime"), e.g. -at: bat, cat, hat.
// Families marked `fromMama: true` are exactly as Mama listed them; the rest are drafts for her to review.

import type { ArtId } from '../components/art'

export type Vowel = 'a' | 'e' | 'i' | 'o' | 'u'

export interface Word {
  text: string
  /** Emoji picture shown with the word. */
  pic?: string
  /** Hand-drawn picture (see components/art.tsx) for words that have no good emoji. */
  art?: ArtId
  /** The sounds to blend, when they are not simply one per letter, e.g. ['sh', 'i', 'p']. */
  parts?: string[]
}

export interface Family {
  /** The shared ending, e.g. "at". */
  rime: string
  /** A little story line made from the family, read at the end of its lesson. */
  line: string
  words: Word[]
  fromMama?: boolean
  /**
   * How the robot voice should say the ending when there's no recording yet.
   * Needed because some voices read "eg" as "e.g." or "op" as "O.P.".
   */
  say?: string
}

export interface VowelUnit {
  vowel: Vowel
  /** Example word the children already know for this vowel sound. */
  keyword: Word
  families: Family[]
}

export const units: VowelUnit[] = [
  {
    vowel: 'a',
    keyword: { text: 'apple', pic: '🍎' },
    families: [
      {
        rime: 'at',
        line: 'The cat sat on a mat.',
        fromMama: true,
        words: [
          { text: 'bat', pic: '🦇' },
          { text: 'cat', pic: '🐱' },
          { text: 'fat', art: 'fat' },
          { text: 'hat', pic: '🎩' },
          { text: 'mat', art: 'mat' },
          { text: 'pat', art: 'pat' },
          { text: 'rat', pic: '🐀' },
          { text: 'sat', art: 'sat' },
          { text: 'vat', art: 'vat' },
        ],
      },
      {
        rime: 'am',
        line: 'The ram has jam.',
        fromMama: true,
        words: [
          { text: 'ham', pic: '🍖' },
          { text: 'jam', art: 'jam' },
          { text: 'mam', pic: '👩🏽' },
          { text: 'ram', pic: '🐏' },
          { text: 'yam', pic: '🍠' },
        ],
      },
      {
        rime: 'an',
        line: 'The man has a van.',
        words: [
          { text: 'can', pic: '🥫' },
          { text: 'fan', art: 'fan' },
          { text: 'man', pic: '🧔🏽' },
          { text: 'pan', pic: '🍳' },
          { text: 'ran', pic: '🏃🏽' },
          { text: 'van', pic: '🚐' },
        ],
      },
      {
        rime: 'ap',
        line: 'The cap is on the tap.',
        words: [
          { text: 'cap', pic: '🧢' },
          { text: 'map', pic: '🗺️' },
          { text: 'nap', pic: '😴' },
          { text: 'tap', art: 'tap' },
        ],
      },
      {
        rime: 'ad',
        line: 'Dad is not mad.',
        words: [
          { text: 'dad', pic: '👨‍👧' },
          { text: 'sad', pic: '😢' },
          { text: 'mad', pic: '😠' },
          { text: 'pad', pic: '📝' },
        ],
      },
      {
        rime: 'ag',
        line: 'The bag has a tag.',
        say: 'agg',
        words: [
          { text: 'bag', pic: '👜' },
          { text: 'tag', pic: '🏷️' },
          { text: 'wag', art: 'wag' },
        ],
      },
    ],
  },
  {
    vowel: 'e',
    keyword: { text: 'egg', pic: '🥚' },
    families: [
      {
        rime: 'et',
        line: 'The pet is in the net.',
        say: 'ett',
        words: [
          { text: 'jet', pic: '✈️' },
          { text: 'net', pic: '🥅' },
          { text: 'pet', pic: '🐹' },
          { text: 'vet', pic: '👩🏽‍⚕️' },
          { text: 'wet', pic: '💧' },
        ],
      },
      {
        rime: 'en',
        line: 'The hen has a pen.',
        words: [
          { text: 'hen', pic: '🐔' },
          { text: 'pen', pic: '🖊️' },
          { text: 'ten', pic: '🔟' },
          { text: 'men', art: 'men' },
        ],
      },
      {
        rime: 'ed',
        line: 'The bed is red.',
        words: [
          { text: 'bed', pic: '🛏️' },
          { text: 'red', pic: '🔴' },
          { text: 'fed', art: 'fed' },
        ],
      },
      {
        rime: 'eg',
        line: 'The peg is on the leg.',
        say: 'egg',
        words: [
          { text: 'leg', pic: '🦵🏽' },
          { text: 'peg', art: 'peg' },
          { text: 'beg', art: 'beg' },
        ],
      },
    ],
  },
  {
    vowel: 'i',
    keyword: { text: 'insect', pic: '🐜' },
    families: [
      {
        rime: 'it',
        line: 'The kit can fit.',
        words: [
          { text: 'kit', pic: '🧰' },
          { text: 'hit', pic: '🏏' },
          { text: 'fit', pic: '🏋🏽' },
        ],
      },
      {
        rime: 'in',
        line: 'The pin is in the bin.',
        words: [
          { text: 'bin', pic: '🗑️' },
          { text: 'pin', pic: '📌' },
          { text: 'win', pic: '🏆' },
          { text: 'fin', pic: '🦈' },
        ],
      },
      {
        rime: 'ip',
        line: 'The zip is on the lip!',
        say: 'ipp',
        words: [
          { text: 'lip', pic: '👄' },
          { text: 'zip', art: 'zip' },
          { text: 'sip', pic: '🥤' },
        ],
      },
      {
        rime: 'ig',
        line: 'The big pig can dig.',
        say: 'igg',
        words: [
          { text: 'pig', pic: '🐷' },
          { text: 'dig', art: 'dig' },
          { text: 'fig', art: 'fig' },
          { text: 'big', art: 'big' },
        ],
      },
    ],
  },
  {
    vowel: 'o',
    keyword: { text: 'octopus', pic: '🐙' },
    families: [
      {
        rime: 'ot',
        line: 'The pot is hot.',
        say: 'ott',
        words: [
          { text: 'cot', art: 'cot' },
          { text: 'dot', pic: '⚫' },
          { text: 'hot', pic: '🔥' },
          { text: 'pot', pic: '🍲' },
        ],
      },
      {
        rime: 'op',
        line: 'The mop can hop.',
        say: 'opp',
        words: [
          { text: 'hop', pic: '🐇' },
          { text: 'mop', art: 'mop' },
          { text: 'top', art: 'top' },
          { text: 'pop', pic: '🎈' },
        ],
      },
      {
        rime: 'og',
        line: 'The dog sat on a log.',
        say: 'ogg',
        words: [
          { text: 'dog', pic: '🐶' },
          { text: 'fog', pic: '🌫️' },
          { text: 'log', pic: '🪵' },
          { text: 'hog', pic: '🐗' },
        ],
      },
    ],
  },
  {
    vowel: 'u',
    keyword: { text: 'umbrella', pic: '☂️' },
    families: [
      {
        rime: 'ut',
        line: 'The nut is in the hut.',
        say: 'utt',
        words: [
          { text: 'cut', pic: '✂️' },
          { text: 'hut', pic: '🛖' },
          { text: 'nut', pic: '🥜' },
        ],
      },
      {
        rime: 'un',
        line: 'It is fun in the sun.',
        words: [
          { text: 'bun', art: 'bun' },
          { text: 'sun', pic: '☀️' },
          { text: 'fun', pic: '🎉' },
        ],
      },
      {
        rime: 'ug',
        line: 'The bug is in the mug.',
        say: 'ugg',
        words: [
          { text: 'bug', pic: '🐛' },
          { text: 'hug', pic: '🤗' },
          { text: 'jug', art: 'jug' },
          { text: 'mug', pic: '☕' },
        ],
      },
      {
        rime: 'um',
        line: 'I hum and hum.',
        words: [
          { text: 'gum', art: 'gum' },
          { text: 'hum', pic: '🎶' },
          { text: 'sum', art: 'sum' },
        ],
      },
    ],
  },
]

/**
 * "Change the middle sound" games: the same first and last letter with a different vowel,
 * e.g. c_t → cat, cot, cut. Every word listed must be a real word.
 */
export interface SwapFrame {
  first: string
  last: string
  words: Word[]
}

export const vowelSwaps: SwapFrame[] = [
  { first: 'c', last: 't', words: [{ text: 'cat', pic: '🐱' }, { text: 'cot', art: 'cot' }, { text: 'cut', pic: '✂️' }] },
  { first: 'h', last: 't', words: [{ text: 'hat', pic: '🎩' }, { text: 'hit', pic: '🏏' }, { text: 'hot', pic: '🔥' }, { text: 'hut', pic: '🛖' }] },
  { first: 'p', last: 'n', words: [{ text: 'pan', pic: '🍳' }, { text: 'pen', pic: '🖊️' }, { text: 'pin', pic: '📌' }] },
  { first: 'b', last: 'g', words: [{ text: 'bag', pic: '👜' }, { text: 'big', art: 'big' }, { text: 'bug', pic: '🐛' }] },
  { first: 'p', last: 't', words: [{ text: 'pat', art: 'pat' }, { text: 'pet', pic: '🐹' }, { text: 'pot', pic: '🍲' }] },
  { first: 'b', last: 'd', words: [{ text: 'bed', pic: '🛏️' }, { text: 'bud', pic: '🌱' }] },
]

export const familyId = (vowel: Vowel, rime: string) => `${vowel}-${rime}`

export function findFamily(id: string): { unit: VowelUnit; family: Family } | undefined {
  for (const unit of units) {
    for (const family of unit.families) {
      if (familyId(unit.vowel, family.rime) === id) return { unit, family }
    }
  }
  return undefined
}

export function familyOfWord(text: string): { unit: VowelUnit; family: Family } | undefined {
  for (const unit of units) {
    for (const family of unit.families) {
      if (family.words.some((w) => w.text === text)) return { unit, family }
    }
  }
  return undefined
}
