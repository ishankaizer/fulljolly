"""Makes the bundled voice: one warm British voice for every word, word ending, instruction and sentence.

    python scripts/voice/make.py /tmp/voice.json MODEL.onnx VOICES.bin WHISPER_DIR [key ...]

Clips that already exist in src/audio/ are left alone, so only new lines are made. Name keys at the end
("prompts/well-done words/cat") to make those again. Each clip is listened back to by a speech recogniser and made
again another way if it was not understood; the ones that never were are listed at the end. See README.md here.
"""
import json, os, re, subprocess, sys
import numpy as np
import onnx
import onnxruntime as ort
import soundfile as sf
import sherpa_onnx
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly

listing, model, voices, whisper, *redo = sys.argv[1:]
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'src', 'audio')
VOICE = 'bf_emma'
k = Kokoro(model, voices)
w = lambda name: next(os.path.join(whisper, f) for f in sorted(os.listdir(whisper)) if name in f and not f.startswith('.'))
asr = sherpa_onnx.OfflineRecognizer.from_whisper(
    encoder=w('encoder.int8'), decoder=w('decoder.int8'), tokens=w('tokens'), language='en', num_threads=1)

# Long vowels, in the International Phonetic Alphabet, so they are never read as letter names.
SOUNDS = {'o': 'ˈɒ', 'ai': 'ˈeɪ', 'ay': 'ˈeɪ', 'ee': 'ˈiː', 'ea': 'ˈiː', 'oa': 'ˈəʊ', 'oo': 'ˈuː', 'oo2': 'ˈʊ', 'ar': 'ˈɑː',
          'or': 'ˈɔː', 'er': 'ˈɜː', 'ow': 'ˈaʊ', 'ou': 'ˈaʊ', 'oi': 'ˈɔɪ', 'igh': 'ˈaɪ'}
# Sounds that only live inside a word: the word, and which part of it to keep.
INSIDE = {'th': ('θˈɪn', 0, 1), 'ng': ('sˈɪŋ', 3, 4)}
VOWEL = {'a': 'a', 'e': 'ɛ', 'i': 'ɪ', 'o': 'ɒ', 'u': 'ʌ'}
CONSONANT = {'g': 'ɡ'}
# Words whose spelling alone is said the wrong way.
SAY = {'a': 'ˈa', 'the': 'ðˈə', 'to': 'tˈuː', 'as': 'ˈaz', 'an': 'ˈan', 'us': 'ˈʌs', 'am': 'ˈam', 'if': 'ˈɪf', 'at': 'ˈat', 'has': 'hˈaz',
       'had': 'hˈad', 'can': 'kˈan', 'and': 'ˈand', 'was': 'wˈɒz', 'are': 'ˈɑː', 'her': 'hˈɜː', 'on': 'ˈɒn', 'under': 'ˈʌndə'}
# A single word said on its own comes out mumbled, so it is said inside one of these and cut out.
CARRIERS = [('nˈaʊ lˈɪsən tə mˌiː, ', '! ðats ɹˈaɪt.'), ('nˈaʊ lˈɪsən tə mˌiː. ', '.'), ('ðə nˈɛkst wˈɜːd ɪz: ', '. vˈɛɹi ɡˈʊd.'),
            ('ɹˈɛpiːt ˈaftə mˌiː, ', ', ðats ɹˈaɪt.')]
SR = 24000
EARLY = .075  # the sound runs this far ahead of the timings the model gives
style = k.get_voice_style(VOICE)
# The same model, also handing back how long it held each symbol.
graph = onnx.load(model)
graph.graph.output.append(onnx.helper.make_tensor_value_info('/encoder/Clip_output_0', onnx.TensorProto.FLOAT, None))
options = ort.SessionOptions()
options.intra_op_num_threads = 1
session = ort.InferenceSession(graph.SerializeToString(), options, providers=['CPUExecutionProvider'])


def speak(phonemes, speed):
    """The audio, and where each symbol starts, in samples."""
    tokens = k.tokenizer.tokenize(phonemes)
    audio, held = session.run(None, {'tokens': np.array([[0, *tokens, 0]], dtype=np.int64), 'style': style[len(tokens)].astype('float32'),
                                     'speed': np.array([speed], dtype=np.float32)})
    return audio.reshape(-1), np.concatenate([[0], np.cumsum(held.reshape(-1))]) * 600


def cut(a, start, end, fade_in=.0125, fade_out=.04):
    a = a[max(0, int(start)):int(end)].copy()
    i, o = int(fade_in * SR), int(fade_out * SR)
    a[:i] *= np.linspace(0, 1, i)
    a[-o:] *= np.linspace(1, 0, o)
    return a


def say_word(phonemes, speed, carrier, part=None):
    before, after = CARRIERS[carrier]
    size = lambda p: len(k.tokenizer.tokenize(p))
    a, at = speak(before + phonemes + after, speed)
    first, last = 1 + size(before), 1 + size(before) + size(phonemes)
    if part:
        return cut(a, at[first + part[0]] - EARLY * SR, at[first + part[1]] - EARLY * SR, .02, .03)
    return cut(a, at[first] - EARLY * SR, at[last] + .03 * SR)


def say_line(text, speed, ending=True):
    """The line, and when each of its words starts in it (in seconds), for lighting words up as they are read."""
    said = [k.tokenizer.phonemize(x, 'en-gb').strip() for x in text.split()] if text.count(' ') else []
    phonemes = k.tokenizer.phonemize(text, 'en-gb').strip()
    a, at = speak(phonemes if ending else phonemes.rstrip('.!?'), speed)
    begin = max(0, at[1] - EARLY * SR)
    spaces = [i for i, c in enumerate(phonemes) if c == ' ']
    marks = [0] + [round(float(at[i + 2] - EARLY * SR - begin) / SR, 2) for i in spaces]
    if len(marks) != len(text.split()):  # two words run together ("of the"): share the time out by length
        total, sizes = float(at[-2] - begin) / SR, [len(x) + 1 for x in said]
        marks = [round(total * sum(sizes[:i]) / sum(sizes), 2) for i in range(len(sizes))]
    return cut(a, begin, len(a)), marks


def trim(a, head=.02, tail=.09, floor=.012):
    loud = np.abs(a) > floor * max(np.abs(a).max(), 1e-6) * 2
    on = np.flatnonzero(loud)
    if not len(on):
        return a
    a = a[max(0, on[0] - int(head * SR)):on[-1] + int(tail * SR)].copy()
    n = int(.012 * SR)
    a[:n] *= np.linspace(0, 1, n)
    a[-n * 3:] *= np.linspace(1, 0, n * 3)
    return a


def level(a, target=.085):
    """Same loudness for every clip, measured on the loud part."""
    frame = np.abs(a)[: len(a) // 240 * 240].reshape(-1, 240)
    rms = np.sqrt((frame ** 2).mean(1))
    busy = rms[rms > rms.max() * .25]
    a = a * (target / max(busy.mean(), 1e-6))
    return a * min(1, .95 / np.abs(a).max())


def save(key, a):
    path = os.path.join(OUT, key.lower() + '.mp3')
    os.makedirs(os.path.dirname(path), exist_ok=True)
    raw = (np.clip(level(trim(a)), -1, 1) * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '48k',
                    '-map_metadata', '-1', path], input=raw, check=True)


prompt, _ = k.create('Now say the word', voice='bf_isabella', speed=1, lang='en-gb')


def heard(a):
    """What the recogniser makes of it. It hears a lone word better after a few others."""
    a = np.concatenate([prompt, np.zeros(int(.45 * SR)), a, np.zeros(int(.5 * SR))]).astype('float32')
    s = asr.create_stream()
    s.accept_waveform(16000, resample_poly(a, 2, 3).astype('float32'))
    asr.decode_stream(s)
    return re.sub(r'^\W*now,? say the words?', '', s.result.text, flags=re.I).strip()


plain = lambda t: re.sub(r'[^a-z ]', '', t.lower().replace('-', ' ')).split()
bare = lambda p: re.sub(r'[ˈˌː\s.,!?]', '', p)
phon = lambda t: bare(k.tokenizer.phonemize(' '.join(plain(t)), 'en-gb'))


def understood(text, got):
    if plain(text) == plain(got) or phon(text) == phon(got):
        return True
    a, b = plain(text), plain(got)
    return len(a) > 3 and len(set(a) - set(b)) <= len(a) // 7


def tries(item):
    text = item['text']
    if item['group'] == 'words':
        p = SAY.get(text) or k.tokenizer.phonemize(text, 'en-gb').strip()
        for carrier, speed in ((0, .78), (1, .85), (2, .8), (3, .78), (0, .68), (1, .95), (2, .9), (0, .88)):
            yield say_word(p, speed, carrier)
    else:
        # Leaving off the full stop keeps the end of a short last word ("mat", "hop") clearer when it was missed.
        slow = item['group'] == 'sentences'
        for speed, ending in ((.78, True), (.78, False), (.72, False), (.85, True)) if slow else ((.92, True), (.86, True), (.98, True)):
            a, times[item['key']] = say_line(text, speed, ending)
            yield a


items = json.load(open(listing))
todo = [i for i in items if (i['key'] in redo if redo else not os.path.exists(os.path.join(OUT, i['key'].lower() + '.mp3')))]
unsure, times = [], {}
for item in todo:
    key, group, name = item['key'], item['group'], item['key'].split('/')[1]
    if group == 'sounds':
        if name in SOUNDS:
            save(key, say_word(SOUNDS[name], .6, 1))
        elif name in INSIDE:
            p, *part = INSIDE[name]
            save(key, say_word(p, .45, 1, part))
        continue
    if group == 'rimes':
        save(key, say_word('ˈ' + VOWEL[name[0]] + ''.join(CONSONANT.get(c, c) for c in name[1:]), .7, 0))
        continue
    first, got = None, []
    for a in tries(item):
        first = a if first is None else first
        got.append(heard(a))
        if understood(item['text'], got[-1]):
            save(key, a)
            break
    else:
        save(key, first)
        if group == 'sentences':
            times[key] = say_line(item['text'], .78)[1]
        unsure.append(key)
        print('?', key, got, flush=True)
# Word timings for the sentences live in one small file the app reads.
path = os.path.join(OUT, 'timings.json')
known = json.load(open(path)) if os.path.exists(path) else {}
known.update({key.split('/')[1]: t for key, t in times.items() if key.startswith('sentences/')})
json.dump(dict(sorted(known.items())), open(path, 'w'), separators=(',', ':'))
print(f'{len(todo)} clips made, {len(unsure)} not understood by the recogniser')
