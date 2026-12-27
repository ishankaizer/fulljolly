# Word Nest: working rules

Word Nest is a phonics app for young children, built for the owner's mother to teach with. Deployed on Vercel from
`main` (https://fulljolly.vercel.app).

## Always push after every change

**After every change, commit and push to `main`, without waiting to be asked.** The owner checks the live site as the
work happens, and Vercel only redeploys on a push. Before ending a turn, confirm nothing is left uncommitted or
unpushed (`git status`, and compare `git log origin/main..HEAD`), and tell the owner plainly whether it is pushed.

Before pushing, run the checks that apply:

- `npx tsc --noEmit` and `npm run build` always.
- `npm run check:course` after touching anything in `src/data/` (words, lessons, sentences, pictures). It must pass.
- `npm run plan` after changing the course, and commit the regenerated `docs/LESSON_PLAN.md`.
- `npm run test:api` after touching `api/` or `src/lib/recordings.ts` / `publish.ts`.

Commit messages describe the change in plain words, with the attribution lines the session asks for.

## Things that have gone wrong before

- **Never ship something that could blank the pictures.** A bundled colour emoji font drew empty boxes and cannot be
  drawn by iOS Safari. Pictures are now SVG files from one illustration set (see "Design language"); `Pic` falls back
  to the device's emoji if a file fails to load.
- **Emoji must be Emoji 13 or older** (older tablets cannot show newer ones), and **no two words may share a picture**.
  `check:course` enforces both.
- **A tablet must never sit on an old version.** Until 27 Dec 2026 a new version waited until every tab with the app was
  closed, and it also held every sound, so the owner saw the old app after a big release. Now `vite.config.ts` turns on
  `skipWaiting`/`clientsClaim`, the service worker holds only the app itself, opening the app asks the server first, and
  `src/lib/offline.ts` saves sounds and pictures afterwards. It reloads at launch or between lessons, never in the
  middle of one. After touching any of this, test a returning visit: open the previous build, swap in the new one on the
  same address, open it again. If the owner says it "looks the same", check what the live site serves AND this.

## Branding

The site is called **Learning Circle** and belongs to **Yellow House Foundation School** (Mama's school). Logos are in
`public/brand/` (processed from the owner's images: enlarged, sharpened, transparent background): `school.png` (crest),
`learning-circle.png`, `gears.png`, and the PNG app icons. The tab-screen header shows both; every lesson and page
header ends with a small crest (`.lesson-top::after` in `styles.css`); the grown-ups page shows both large. Keep the
crest small, it must never get in the way of a lesson.

## Design language (rebuilt Dec 2026 as "the world around the Yellow House")

Every tab is a place in one illustrated world, and lessons happen on the hills nearby. Keep everything in this one
language:

- **Places** (`src/components/World.tsx`, pieces in `shapes.tsx`): A to Z is the school garden, Sounds the pond, Words
  the town with its word train, Games the fairground, Stories the reading tree at night. `TabShell` draws the place,
  Pip's speech bubble and the one big "start here" button. Everything that is not a tab stands on `Hills`.
- **No cards around activities.** A lesson step stands straight in the world: white objects with a solid edge.
- **Tokens** are at the top of `src/styles.css`. Use the variables, not new hex colours. The world, rewards, games, tests
  and letter pages are styled in `src/world.css`; paper is in `src/print.css`.
- **Depth is a solid edge, never a blurry shadow.**
- **Two fonts**: Fredoka (`--ui`) for the interface, Andika (`--read`) for anything a child reads, because its letter
  shapes match handwriting.
- **No emoji characters in the interface.** Interface icons are the stroke icons in `Icon` (`src/components/ui.tsx`).
  Pictures are drawn by `<Pic e="🐱">` (`src/components/Pic.tsx`), which shows `public/pics/<code>.svg` from the
  Fluent Emoji Flat set (MIT). `npm run pictures` (also run by `npm run build`) rewrites `public/pics/` from every
  emoji found in `src/`, and fails if one has no illustration. Words without a good picture get a drawing in
  `src/components/art.tsx`. `Drawing` shows either kind with no frame, `Picture` with one.
- **Pip the mascot** (`src/components/Pip.tsx`) is a yellow bird with the crest's red tuft. Moods: idle, talk, cheer,
  think, proud, cheerUp. Wrong answers are never punished: Pip encourages. Praise varies (`praise()`, `cheerLine()` in
  `src/data/prompts.ts`).
- **The well-done screen** (`WellDone.tsx`, used by lessons, games, tests and stories) shows stars, a new sticker, and
  "you are getting stronger at these". What took more than one try is saved per child for the teacher.

## Play and rewards

- **Rewards** (`src/lib/rewards.ts`): `finish(id, stars)` keeps the stars, counts the day (streak) and gives a sticker the
  first time each day a thing is finished. 40 stickers go in a sticker book (`/stickers`) children arrange themselves.
- **Today** (front page) is a three-step plan: learn, play, read.
- **Games**: six free-play games in `src/games/` (`/play/<id>`), plus the practice games made from lesson activities.
- **Letter sound show** (`/show`): the alphabet played like a video, letter, sound and picture.
- **Tests** (`src/data/quizzes.ts`, `/quiz/<id>`): ten fresh questions, marked by the app. The same questions print as
  test papers.
- **Stories** (`src/data/books.ts`): scenes are drawn from sprites by `Scene.tsx`; words light up as they are read.
- **A game must never wait for `say()` to answer true** before moving on: a tap on the speaker interrupts it and the
  game would be stuck. Use `alive` from `useVoice`.

## Student mode and teacher mode

The app opens in **student mode**: children can play, switch to their own name, and nothing else. **Teacher mode** opens
with a 4-digit PIN (chosen the first time; stored only as a hash, `src/lib/teacher.ts`, `src/components/PinPad.tsx`).
It closes after ten quiet minutes, when the tab is closed, or on Lock. "Forgot your PIN?" asks a two-digit sum.
The teacher desk (`src/screens/Teacher.tsx`, route `/teacher`; `/studio` and `/plan` are also teacher-only) has: Class
(each child's progress by section and the words they needed more tries at), Class work, Print (tracing sheets, word families, test papers, certificates; `src/screens/Print.tsx`), Sounds and
voice, Setup. In teacher mode every lesson also has a microphone button (`RecordDock.tsx`) listing what was just heard,
so Mama can record in context.

**Class-work links** need no server: the list of pages is encoded in the web address, `/#/work/<code>`
(`workLink`/`parseWork` in `src/lib/teacher.ts`). Opening one shows the list with ticks; the back button of a page
opened from it returns to the list (`setReturnTo`). While teacher mode is open a strip across the top
(`src/components/TeacherBar.tsx`) offers Desk, Send page (WhatsApp), Copy link and Lock. Every page already has its own
link, so any page can be sent.

## Bundled sounds

Every sound, word, ending, instruction and sentence has a file in `src/audio/`, so the device's own voice is only a
fallback. The letter sounds are Open Letter Sounds (CC0) and Wikimedia cuts; everything else is one made voice, Kokoro
"Emma" (Apache 2.0). Sources and the list of clips a person should listen to are in `src/audio/CREDITS.md`; how to make
clips for new words is in `scripts/voice/README.md`. **After adding words, sentences or prompts, make their clips.**
Nobody on the project has listened to all of them yet. A recording made in the app always wins.

A whole sentence plays its own recording if there is one, else word by word if the teacher has recorded any of its words
(so her voice is heard), else the bundled reading. Music (`src/lib/music.ts`) and effects (`src/lib/sfx.ts`) are made
in the browser; music plays only on the main screens.

## How it is built

- React + Vite + TypeScript, static site, no server. Framer Motion for animation, Howler for audio.
- The front page is the Nursery alphabet (`src/screens/AlphabetHome.tsx`, `AlphabetPage.tsx`): word lists in
  `src/data/alphabet.ts`, handwriting strokes for all 52 letters in `src/data/glyphs.ts`. The tab bar is A to Z,
  Sounds, Words (vowels and families, blends, tricky words, sentences), Games, Stories. Letter and vowel pages share
  `src/components/LetterWork.tsx`.
- The whole course is data in `src/data/course.ts` (stages, groups, lessons, sentences) with words in
  `src/data/vocab.ts` and `src/data/curriculum.ts`. Lessons are assembled from activities in `src/activities/` by
  `src/screens/Lesson.tsx`. A word is a list of sounds ("parts"), so `ship` is `sh-i-p`.
- Every word may only use sounds taught earlier on the pathway. Keep it that way when adding content.
- Audio: a recording made in the app beats a bundled file in `src/audio/`, which beats the device voice
  (`src/lib/audio.ts`). Recordings are kept in IndexedDB (`src/lib/recordings.ts`).
- **The shared voice library.** Recordings made on one tablet are published (one button, passcode-protected) to
  Vercel Blob storage via the serverless functions in `api/` (rules in `api/_voice.ts`, storage in
  `api/_blobStore.ts`), and every tablet downloads them on launch (`src/lib/publish.ts`). Own recording beats
  shared beats bundled file beats device voice. Setup steps for the owner are in `docs/PUBLISHING.md`; the owner must
  connect a Blob store and set `PUBLISH_PASSCODE` in Vercel before sharing works. `npm run dev:api` runs the same
  functions locally with files in `.voice-dev/`. Relative imports in `api/` need a `.js` extension.
- Progress and settings are saved on the device, one set of stars per child (`src/lib/settings.ts`).

## Testing

Play lessons through in a real browser (Playwright is installed globally) on a tablet (1024x768), a phone (390x844),
a small phone (360x640) and a phone on its side (844x390). Screens must fit without scrolling, and the Next button
must stay reachable. Look at screenshots, not just exit codes.

## Mama's brief (the teacher, from WhatsApp, 21 Oct)

She wants a **library** organised by syllabus, where every page has its **own link** so the class WhatsApp group can be
sent "class work" to follow.

1. **Nursery:** pages for the alphabet, Aa to Zz. The "Aa" page shows capital A and small a, the sound, tracing, and some
   words starting with the short sound of a. And so on for every letter.
2. **Then the vowels and three-letter words:** the same pattern (sound, tracing), then short lines like stories:
   "The cat sat on a mat."
3. **After all the vowels:** stories made of three-letter words: "My dog is fat. She sat on my hat. My hat is flat."
4. **Then the UKG syllabus** (topics not sent yet).
5. **Test papers** she already has, to go into the library.
6. The owner adds: record **voice recordings for every word, for consistency** (one voice throughout).

## Still to do

Waiting for the owner or Mama:

- The Vercel setup in `docs/PUBLISHING.md`, so recordings can be shared between tablets.
- Mama listening to the sounds and recording over any she does not like; checking the stroke order of the letters.
- The UKG syllabus topics, and Mama's own test papers.

Ideas not started: original songs, syncing progress between devices, lesson locking (class-work links cover most of it).
