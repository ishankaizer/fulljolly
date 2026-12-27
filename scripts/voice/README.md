# The bundled voice

Every word, word ending, instruction and sentence in the app is spoken by one voice: "Emma" (`bf_emma`), a British
voice from [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), an open speech model (Apache 2.0). A recording made in
the app always wins over it, clip by clip.

The app itself never runs any of this. It is only for making new clips after words, sentences or instructions change.

## Making the missing clips

You need Python 3.11 or newer, ffmpeg, and three downloads (about 500 MB in all, kept outside the project):

- `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the [kokoro-onnx releases](https://github.com/thewh1teagle/kokoro-onnx/releases)
- `sherpa-onnx-whisper-base.en`, a speech recogniser, from the [sherpa-onnx releases](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models)

```sh
pip install kokoro-onnx==0.7.0 onnx onnxruntime sherpa-onnx soundfile scipy
node scripts/voice/list.mjs > /tmp/voice.json
python scripts/voice/make.py /tmp/voice.json kokoro-v1.0.onnx voices-v1.0.bin sherpa-onnx-whisper-base.en
```

Only clips with no file yet are made. To make some again, put their keys at the end: `words/cat sentences/we-can-hop`.
Delete the old file of anything you remove from the course.

## How it works

- A single word said on its own comes out mumbled, so each word is said inside a phrase ("Now listen to me: cat!") and
  cut out using the timings the model gives.
- Whole sentences also give the moment each word starts. Those go in `src/audio/timings.json`, which lights words up
  as they are read.
- A speech recogniser listens to every clip. If it does not hear the right thing the clip is made again another way.
  The recogniser is poor at very short words, so the ones it never understood are listed, not thrown away: a person
  should listen to those. The current list is in `src/audio/CREDITS.md`.
