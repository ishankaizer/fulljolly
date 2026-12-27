# Where the bundled sounds come from

These are the starting voice of the app. A recording made in the app always replaces them.

| Sounds | Source | Licence |
| --- | --- | --- |
| The letter sounds `a` to `z` except `o`, and `qu` | [Open Letter Sounds](https://github.com/tavinathanson/nemophones) by Purple Computer, voice "marin" (computer-made, each clip listened to and approved by a person there) | CC0 1.0, no credit needed |
| `sh`, `ch` | Cut from the Wikimedia Commons recordings "Voiceless postalveolar fricative" and "Voiceless postalveolar affricate" by Peter Isotalo (the vowels around the consonant were removed) | CC BY-SA 3.0 |
| `o`, `th`, `ng`, the long vowels, and every word, word ending, instruction and sentence | Made with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), voice "Emma" (computer-made, British). How: `scripts/voice/README.md` | Apache 2.0 |

The music and the sound effects are made by the app itself while it runs (`src/lib/music.ts`, `src/lib/sfx.ts`), so
there is nothing to license.

## Please listen to these

Every clip was checked by a speech recogniser. **No person on this project has listened to them all yet.** Start with:

- All the letter sounds, above all `o`, `th`, `ng` and the long vowels, which are new.
- Words the recogniser could not make out. Most are fine (it is poor at very short words), but these are the likeliest
  to need recording again: a, am, an, are, bag, bat, boil, boy, car, card, cash, chat, chick, clock, coin, corn, cot, crab, crayon, door, dot, fern, flag, fog, fork, ham, igloo, koala, mail, mam, nine, nut, otter, owl, pad, park, path, pay, pear, peg, pie, pin, pool, scarf, she, sheep, shirt, sip, six, sled, surf, ten, tie, torch, toy, van, vest, wool, zero.
- Sentences it was unsure of: a bug is on the mug, a cat can see the fish, a dog is in the bed, a dog is on the log, a frog is on the log, ben let the hen in, i hum and hum, stop truck stop, the cat has the fish, the nut is in the hut, the ram has jam, the shop has fish.

To replace one: open any page that uses it in teacher mode and tap the microphone button, or find it in the sound library.
