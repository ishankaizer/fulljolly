import { audioOut } from './sfx'
import { loadSettings } from './settings'

// Quiet background music for the main screens and the free-play games, made up as it goes from a five-note scale so
// it never repeats exactly and never clashes. It fades right down whenever Pip or a word is being heard, and lessons
// stay silent: a child has to be able to hear the sounds.

const BEAT = 0.5 // seconds
const chords = [
  [0, 4, 7], // C
  [-3, 0, 4], // A minor
  [-7, -3, 0], // F
  [-5, -1, 2], // G
]
const tune = [0, 2, 4, 7, 9, 12]
const hz = (n: number) => 261.63 * 2 ** (n / 12)

let bus: GainNode | undefined
let timer: number | undefined
let nextAt = 0
let beat = 0
let place = 2
let wanted = false
let quiet = false

function pluck(ctx: AudioContext, freq: number, t: number, gain: number, secs: number, type: OscillatorType = 'sine') {
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t + secs)
  osc.connect(g).connect(bus!)
  osc.start(t)
  osc.stop(t + secs + 0.02)
}

function schedule() {
  const a = audioOut()
  if (!a || !bus) return
  if (nextAt < a.ctx.currentTime) nextAt = a.ctx.currentTime + 0.05
  while (nextAt < a.ctx.currentTime + 0.4) {
    const chord = chords[Math.floor(beat / 8) % 4]
    if (beat % 4 === 0) pluck(a.ctx, hz(chord[0] - 12), nextAt, 0.5, 1.1, 'triangle')
    if (beat % 2 === 1) pluck(a.ctx, hz(chord[1 + (beat % 4 === 1 ? 0 : 1)]), nextAt, 0.16, 0.5)
    // The tune wanders to a nearby note, rests now and then, and lands on the chord at the start of each bar.
    if (Math.random() < (beat % 8 === 0 ? 1 : 0.55)) {
      place = Math.max(0, Math.min(tune.length - 1, place + Math.round(Math.random() * 2.6 - 1.3)))
      const note = beat % 8 === 0 ? chord[2] + (chord[2] < 0 ? 12 : 0) : tune[place]
      pluck(a.ctx, hz(note + 12), nextAt, 0.3, 0.7)
      pluck(a.ctx, hz(note + 12) * 4, nextAt, 0.05, 0.14)
    }
    nextAt += BEAT / 2 + (beat % 2 === 0 ? 0.03 : -0.03) // a little swing
    beat++
  }
}

const level = () => (quiet ? 0.008 : 0.06)

function refresh() {
  const play = wanted && loadSettings().music && document.visibilityState === 'visible'
  if (play && timer === undefined) {
    // Browsers only allow sound after a first touch.
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return
    const a = audioOut()
    if (!a) return
    bus ??= a.ctx.createGain()
    bus.connect(a.out)
    bus.gain.setValueAtTime(0.0001, a.ctx.currentTime)
    bus.gain.linearRampToValueAtTime(level(), a.ctx.currentTime + 1.5)
    nextAt = 0
    timer = window.setInterval(schedule, 120)
  } else if (!play && timer !== undefined) {
    window.clearInterval(timer)
    timer = undefined
    const a = audioOut()
    if (a && bus) bus.gain.setTargetAtTime(0.0001, a.ctx.currentTime, 0.15)
  }
}

/** Screens say whether they want music; it also needs the setting on and the app in front. */
export function wantMusic(on: boolean) {
  wanted = on
  refresh()
}
export const refreshMusic = refresh

/** Turn the music right down while something is being said. */
export function duck(on: boolean) {
  quiet = on
  const a = timer !== undefined ? audioOut() : undefined
  if (a && bus) bus.gain.setTargetAtTime(level(), a.ctx.currentTime, on ? 0.06 : 0.5)
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', refresh)
  window.addEventListener('pointerup', () => window.setTimeout(refresh, 0))
}
