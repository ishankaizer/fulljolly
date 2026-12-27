# Word Nest

Phonics games that teach young children to read three-letter words (cat, cot, cut), built around
how Mama teaches: one vowel at a time, one word family at a time (‑at: bat, cat, hat… ‑am: ham, jam, ram…).
Pip the bird guides every lesson.

## The front page: A to Z

The app opens on a card for every letter, A to Z (the Nursery syllabus). Each letter page shows the capital and small
letter, **how to write them** (an animated demonstration with numbered strokes on handwriting lines), a tracing box that
follows the real strokes, the sound, and words that start with it. Stroke data is in `src/data/glyphs.ts`; the word
lists are in `src/data/alphabet.ts`. Every page has its own link, e.g. `/#/alphabet/a`.

## The course

The whole course is data (`src/data/course.ts`) in eight stages, from letter sounds to sentences. The written plan is in
[`docs/LESSON_PLAN.md`](docs/LESSON_PLAN.md) and is also shown inside the app (teacher desk, Setup).

1. **Letter sounds:** 24 lessons in four groups, covering all 26 letters.
2. **Three-letter words:** the vowel word families (-at, -am, ...).
3. **First sentences:** tricky words (I, the, a, is, to, has) and "The cat sat on a mat."
4. **Two letters, one sound:** sh, ch, th, ng, qu.
5. **Four-letter words:** two consonants side by side (clap, frog, hand, lamp).
6. **Two vowels back to back:** ai, ee, oa, oo, ar, or, er, ow, oi, ou, ay, ea, igh.
7. **Longer sentences:** "He is a boy." and "I like to play in the rain."
8. **Practice:** swap the middle sound (cat, cot, cut).

Five tabs, each a place in the world around the Yellow House: **A to Z** (the garden), **Sounds** (the pond), **Words**
(the town), **Games** (the fairground) and **Stories** (the reading tree).

## Play, stories and rewards

- **Games:** Balloon pop, Feed the frog (rhymes), Find the pairs, Stepping stones (alphabet order), Sound baskets
  (first sounds) and Paint, plus practice games made from the lessons.
- **Letter sound show:** the whole alphabet played like a video.
- **Stories:** 12 picture stories made of words the child can read. Words light up as they are read.
- **Tests:** ten questions each, different every time.
- **Rewards:** stars, a sticker for each new thing finished in a day, a sticker book to arrange, and days in a row.

## For the teacher

Tap the lock on the front page and enter the PIN. The desk has each child's progress, class-work links for WhatsApp,
**printable tracing sheets, word-family sheets, test papers and certificates**, the sound library, and setup. In teacher
mode a microphone button on every lesson records what was just heard.

`npm run check:course` proves every word only uses sounds taught before it, every sentence only uses words the child
has met, and no two words share a picture. Run it after changing the course. `npm run plan` rewrites the written plan.

## How a word-family lesson works

Each word family is one lesson:

1. **Meet the family:** see and hear the shared ending, e.g. "‑at".
2. **Blend:** for every word in the family, the child slides a ball under the letters. Each sound plays as the
   ball passes it, then the sounds join into the word and its picture pops up. Tapping the ball slides it
   automatically for children who find dragging hard. Lots of repetition on purpose: that's how blending sticks.
3. **Build:** hear a word and pick its first letter: _ a t → c a t.
4. **Read and match:** read the word (tap any letter to hear its sound) and tap the matching picture.
5. **Read a line:** a story line made of those words ("The cat sat on a mat."), first to read, then to build.
6. **Stars:** 1–3 stars depending on how many tries it took, saved on the device.

There is also a **Swap the middle sound** challenge (c _ t → cat, cot, cut) on the map.

Wrong answers never buzz. The child hears what they picked, then hears the word again.

## Changing the words

All lesson content is in [`src/data/curriculum.ts`](src/data/curriculum.ts). Add or remove words, add families,
or change pictures there. Families marked `fromMama: true` are exactly Mama's lists. The others are drafts for her to check.

## Voices and recordings

Everything has a recorded voice already: one voice for every word, instruction and sentence, listed in
[`src/audio/CREDITS.md`](src/audio/CREDITS.md). A recording made in the app always replaces it. To make clips for new
words, see [`scripts/voice/README.md`](scripts/voice/README.md).

**Sharing the voice with every tablet:** recordings made in the sound library are shared with one button and every tablet downloads them automatically. One-time setup: [`docs/PUBLISHING.md`](docs/PUBLISHING.md).

## Running it

```sh
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into dist/
```

It's a static site: React + Vite + TypeScript, Framer Motion for animation, and Howler for audio. It installs to
a tablet's home screen and works offline (PWA). Vercel detects Vite automatically: import the repo and deploy.

Pictures are from the Fluent Emoji Flat set (MIT) and our own drawings (`src/components/art.tsx`).
