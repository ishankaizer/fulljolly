# Recordings

Every sound, word, instruction and sentence in the app has a file here (made by `scripts/voice/`, sources in
`CREDITS.md`). A recording made in the app wins over the file; if a file is missing, the device's voice speaks instead.

| Folder | File name | Example |
|---|---|---|
| `sounds/` | the letter | `s.mp3` is the pure sound "sss", `a.mp3` is "a" as in apple |
| `rimes/` | the word ending | `at.mp3`, `am.mp3` |
| `words/` | the word | `cat.mp3`, `apple.mp3` |
| `prompts/` | the instruction id | `blend-intro.mp3`, `well-done.mp3` (ids are in `src/data/prompts.ts`) |
| `sentences/` | the words joined by hyphens | `the-cat-sat-on-a-mat.mp3` |

`timings.json` says when each word starts in each bundled sentence, so words light up as they are read.

`.mp3`, `.m4a`, `.wav` and `.ogg` all work. Keep each clip short with no silence at the start or end.

## Recording in the app

Two ways, both in teacher mode: the sound library (teacher desk, Sounds and voice), or the microphone button on any
lesson, which lists what was just heard. Recordings work immediately on that tablet. To ship them to every device:

1. In the sound library, tap **Save a backup**.
2. Run `node scripts/unpack-recordings.mjs word-nest-recordings.json`. This writes the files into the folders above.
3. Commit and deploy.
