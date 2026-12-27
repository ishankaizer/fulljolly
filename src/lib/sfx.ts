import { loadSettings } from './settings'

// Every sound effect is made on the spot from a few simple instruments, so there are no files to load and they all
// sound like they come from one toy box: a wooden marimba, a bubble, a glockenspiel and a soft whoosh.

let ctx: AudioContext | undefined
let out: GainNode | undefined

/** The shared audio output for effects and music. */
export function audioOut(): { ctx: AudioContext; out: GainNode } | undefined {
  try {
    if (!ctx) {
      ctx = new AudioContext()
      const limiter = ctx.createDynamicsCompressor()
      limiter.threshold.value = -14
      out = ctx.createGain()
      out.connect(limiter).connect(ctx.destination)
    }
    if (ctx.state === 'suspended') void ctx.resume()
    return { ctx, out: out! }
  } catch {
    return undefined
  }
}

/** One ringing note: `partials` are [times the pitch, loudness, seconds]. */
function ring(freq: number, at: number, partials: [number, number, number][], gain: number) {
  const a = audioOut()
  if (!a) return
  const t = a.ctx.currentTime + at
  for (const [ratio, level, secs] of partials) {
    const osc = a.ctx.createOscillator()
    const g = a.ctx.createGain()
    osc.frequency.value = freq * ratio
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(gain * level, t + 0.006)
    g.gain.exponentialRampToValueAtTime(0.0001, t + secs)
    osc.connect(g).connect(a.out)
    osc.start(t)
    osc.stop(t + secs + 0.02)
  }
}
export const marimba = (freq: number, at = 0, gain = 0.16) => ring(freq, at, [[1, 1, 0.42], [3.9, 0.28, 0.12], [9.2, 0.08, 0.05]], gain)
export const bell = (freq: number, at = 0, gain = 0.09) => ring(freq, at, [[1, 1, 0.9], [2.76, 0.4, 0.5], [5.4, 0.2, 0.25]], gain)

/** A tone that slides from one pitch to another: bubbles, boings and slides. */
function slide(from: number, to: number, secs: number, gain = 0.16, at = 0, type: OscillatorType = 'sine') {
  const a = audioOut()
  if (!a) return
  const t = a.ctx.currentTime + at
  const osc = a.ctx.createOscillator()
  const g = a.ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(from, t)
  osc.frequency.exponentialRampToValueAtTime(to, t + secs)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + 0.008)
  g.gain.exponentialRampToValueAtTime(0.0001, t + secs + 0.04)
  osc.connect(g).connect(a.out)
  osc.start(t)
  osc.stop(t + secs + 0.06)
}

let noise: AudioBuffer | undefined
/** A puff of filtered air that sweeps between two pitches. */
function puff(from: number, to: number, secs: number, gain: number, at = 0) {
  const a = audioOut()
  if (!a) return
  if (!noise) {
    noise = a.ctx.createBuffer(1, a.ctx.sampleRate, a.ctx.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  const t = a.ctx.currentTime + at
  const src = a.ctx.createBufferSource()
  src.buffer = noise
  const f = a.ctx.createBiquadFilter()
  f.type = 'bandpass'
  f.Q.value = 1.1
  f.frequency.setValueAtTime(from, t)
  f.frequency.exponentialRampToValueAtTime(to, t + secs)
  const g = a.ctx.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + secs * 0.35)
  g.gain.exponentialRampToValueAtTime(0.0001, t + secs)
  src.connect(f).connect(g).connect(a.out)
  src.start(t, Math.random() * 0.4, secs + 0.05)
}

const C = 523.25
const step = (n: number) => C * 2 ** (n / 12)
const on = (play: () => void) => () => {
  if (loadSettings().effects) play()
}

/** Right answers climb a little higher each time in a row, so a run of them sounds like a tune. */
let streak = 0
const scale = [0, 2, 4, 7, 9]

export const sfx = {
  tap: on(() => marimba(step(7), 0, 0.12)),
  pop: on(() => slide(340, 980, 0.07, 0.15)),
  whoosh: on(() => puff(500, 2400, 0.32, 0.1)),
  page: on(() => puff(2600, 900, 0.26, 0.09)),
  drop: on(() => slide(620, 210, 0.12, 0.18)),
  boing: on(() => {
    slide(220, 520, 0.12, 0.16, 0, 'triangle')
    slide(520, 300, 0.16, 0.1, 0.12, 'triangle')
  }),
  splash: on(() => {
    puff(1800, 500, 0.3, 0.16)
    slide(700, 1300, 0.08, 0.08, 0.05)
  }),
  burst: on(() => {
    puff(3000, 900, 0.12, 0.3)
    slide(900, 260, 0.09, 0.14)
  }),
  choo: on(() => {
    ring(step(-5), 0, [[1, 1, 0.5], [1.26, 0.8, 0.5]], 0.1)
    ring(step(-5), 0.28, [[1, 1, 0.7], [1.26, 0.8, 0.7]], 0.1)
  }),
  gulp: on(() => {
    slide(420, 170, 0.1, 0.2)
    slide(190, 360, 0.09, 0.14, 0.13)
  }),
  sparkle: on(() => [12, 16, 19, 24, 28].forEach((n, i) => bell(step(n), i * 0.055, 0.05))),
  right: on(() => {
    const up = scale[Math.min(streak, 4)]
    streak++
    ;[0, 4, 7, 12].forEach((n, i) => marimba(step(n + up), i * 0.07))
    bell(step(12 + up), 0.28, 0.06)
  }),
  tryAgain: on(() => {
    streak = 0
    marimba(step(-3), 0, 0.12)
    marimba(step(-7), 0.13, 0.1)
  }),
  cheer: on(() => {
    ;[0, 4, 7, 12, 7, 12, 16].forEach((n, i) => marimba(step(n), i * 0.09, 0.17))
    ;[12, 16, 19, 24].forEach((n, i) => bell(step(n), 0.62 + i * 0.06, 0.06))
  }),
}
