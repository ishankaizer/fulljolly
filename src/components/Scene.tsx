import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Art, type ArtId } from './art'
import { Pic } from './Pic'
import { at, Blocks, Cloud, Fence, Flower, LilyPad, Moon, Pine, Reeds, Shop, Sun, stars, Tree, YellowHouse } from './shapes'

/** The places stories happen in. */
export type SceneName = 'room' | 'garden' | 'farm' | 'pond' | 'rain' | 'street' | 'night' | 'sea' | 'nightsea'

export interface Sprite {
  /** An emoji from the picture set, or "art:mat" for one of our own drawings. */
  pic: string
  /** Middle, as a percentage across. */
  x: number
  /** Feet, as a percentage down. */
  y: number
  /** Height as a percentage of the picture's height. */
  size: number
  /** The word heard when it is tapped. */
  say?: string
  move?: 'breathe' | 'hop' | 'run' | 'shake' | 'float' | 'peek'
  flip?: boolean
  flipY?: boolean
  squash?: boolean
}

const W = 800
const H = 500
const sky = (top: string, bottom: string, id: string) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="1" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </>
)

const backdrops: Record<SceneName, ReactNode> = {
  room: (
    <>
      <rect width={W} height={H} fill="#ffe3b8" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={i * 96 + 20} width="34" height="380" fill="#ffd9a1" />
      ))}
      <rect y="362" width={W} height="16" fill="#fff" />
      <rect y="378" width={W} height="122" fill="#d99a5e" />
      <path d="M0 414h800M0 454h800M180 378v36M460 378v36M700 378v36M90 414v40M330 414v40M590 414v40M240 454v46M520 454v46" stroke="#c4824a" strokeWidth="4" />
      <rect x="500" y="66" width="190" height="170" rx="14" fill="#fff" />
      <rect x="514" y="80" width="162" height="142" rx="6" fill="#a9defb" />
      <path d="M514 190q50-32 90-10t72-14v56H514z" fill="#7fd67a" />
      {at(560, 130, 0.4, <Cloud />)}
      <path d="M595 80v142M514 150h162" stroke="#fff" strokeWidth="9" />
      <path d="M486 56h218" stroke="#a4683a" strokeWidth="10" strokeLinecap="round" />
      <path d="M492 60q-2 100-14 190q34 4 46-30q10-70 8-160zM698 60q2 100 14 190q-34 4-46-30q-10-70-8-160z" fill="#ff8f7d" />
      <rect x="110" y="84" width="150" height="116" rx="10" fill="#7c5cff" />
      <rect x="122" y="96" width="126" height="92" rx="5" fill="#fff" />
      {at(185, 186, 0.36, YellowHouse)}
      {at(60, 384, 0.95, <Blocks letters="abc" />)}
    </>
  ),
  garden: (
    <>
      {sky('#7fd0ff', '#e6f7ff', 'sc-garden')}
      <g className="luminary">{at(690, 90, 0.8, Sun)}</g>
      {at(180, 120, 0.8, <Cloud />)}
      {at(470, 90, 0.55, <Cloud o={0.9} />)}
      <path d="M0 330q200-90 420-30t380-30v230H0z" fill="#a5e08d" />
      {at(120, 352, 1.15, <Tree fruit="#ff6b5e" />)}
      {at(700, 340, 1.3, <Tree c="#5cc873" d="#3fae60" />)}
      {at(560, 336, 0.62, YellowHouse)}
      <path d="M0 370q240-40 460-8t340-18v156H0z" fill="#7fd06a" />
      <path d="M0 440q260-22 800-6v66H0z" fill="#67bf55" />
      {[[60, 420, '#fff'], [250, 402, '#ffc93c'], [420, 470, '#ff8fb0'], [650, 420, '#fff'], [750, 470, '#ffc93c'], [150, 480, '#ff8fb0']].map(([x, y, c]) => at(x as number, y as number, 1, <Flower c={c as string} />, `${x}`))}
    </>
  ),
  farm: (
    <>
      {sky('#8fd8ff', '#fff3d6', 'sc-farm')}
      <g className="luminary">{at(130, 96, 0.8, Sun)}</g>
      {at(420, 110, 0.7, <Cloud />)}
      <path d="M0 320q180-70 400-30t400-40v250H0z" fill="#ffe08a" />
      <path d="M30 318l60 60M130 296l60 80M250 288l50 80M390 290l30 80" stroke="#f5c65a" strokeWidth="8" strokeLinecap="round" />
      <g transform="translate(610 346)">
        <path d="M-90 0v-120l90-60 90 60V0z" fill="#e8483f" />
        <path d="M-104-112L0-186l104 74" stroke="#fff" strokeWidth="14" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M-36 0v-74h72V0z" fill="#fff" />
        <path d="M-28 0v-66h56V0z" fill="#b8342c" />
        <path d="M-28-66L28 0M28-66L-28 0" stroke="#fff" strokeWidth="6" />
        <circle cy="-112" r="16" fill="#fff" />
        <circle cy="-112" r="10" fill="#7a2520" />
      </g>
      {at(250, 340, 0.9, <Tree />)}
      <path d="M0 350q260-30 800-6v156H0z" fill="#8ad06f" />
      {at(20, 366, 1.1, <Fence n={8} />)}
      <path d="M0 430q260-20 800-4v74H0z" fill="#6fbf58" />
    </>
  ),
  pond: (
    <>
      {sky('#8fdcff', '#eafaff', 'sc-pond')}
      <g className="luminary">{at(120, 96, 0.72, Sun)}</g>
      {at(560, 100, 0.75, <Cloud />)}
      <path d="M0 270q200-70 400-20t400-30v120H0z" fill="#8ad98a" />
      {at(690, 262, 1.1, <Tree />)}
      {at(250, 262, 0.9, Pine)}
      <path d="M0 300q400-40 800 0v200H0z" fill="#3ec1d8" />
      <path d="M0 360q100-14 200 0t200 0t200 0t200 0v140H0z" fill="#2fafca" />
      <path d="M0 430q100-14 200 0t200 0t200 0t200 0v70H0z" fill="#239ab6" />
      {at(120, 380, 1, <LilyPad flower />)}
      {at(690, 400, 1.2, <LilyPad />)}
      {at(610, 336, 0.7, <LilyPad flower />)}
      {at(40, 350, 1.1, Reeds)}
      {at(764, 350, 1.2, Reeds)}
    </>
  ),
  rain: (
    <>
      {sky('#8ea6c9', '#d5e2ef', 'sc-rain')}
      {at(180, 120, 1.15, <Cloud />)}
      {at(470, 100, 1.3, <Cloud />)}
      {at(720, 130, 1, <Cloud />)}
      <path d="M0 330q200-60 420-20t380-20v210H0z" fill="#86c08a" />
      {at(110, 350, 1.1, <Tree c="#4aa56d" d="#3a8f5b" />)}
      <path d="M0 380q260-30 800-6v126H0z" fill="#6cb070" />
      <ellipse cx="240" cy="456" rx="120" ry="16" fill="#a9d3ee" />
      <ellipse cx="620" cy="470" rx="90" ry="12" fill="#a9d3ee" />
      <g className="rain-fall" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".75">
        {Array.from({ length: 34 }, (_, i) => (
          <path key={i} d={`M${(i * 97) % 800} ${(i * 61) % 470}l-7 24`} />
        ))}
      </g>
    </>
  ),
  street: (
    <>
      {sky('#8fd8ff', '#fff1dc', 'sc-street')}
      <g className="luminary">{at(660, 90, 0.72, Sun)}</g>
      {at(240, 100, 0.7, <Cloud />)}
      {at(90, 350, 1.45, <Shop />)}
      {at(240, 350, 1.2, <Shop c="#17b3a3" sign="#f29a12" w="#e7dcff" />)}
      {at(470, 350, 1.35, <Shop c="#7c5cff" sign="#e85d8f" w="#dff5e6" />)}
      {at(370, 350, 0.9, <Tree />)}
      {at(610, 350, 0.95, <Tree fruit="#ffc93c" />)}
      <rect y="346" width={W} height="54" fill="#e9dcc8" />
      <rect y="394" width={W} height="10" fill="#cdbb9f" />
      <rect y="404" width={W} height="96" fill="#707c96" />
      <path d="M20 456h780" stroke="#fff" strokeWidth="8" strokeDasharray="60 46" />
    </>
  ),
  night: (
    <>
      {sky('#1b2a63', '#5a5fb8', 'sc-night')}
      {stars([[80, 70, 10], [210, 130, 7], [330, 60, 9], [470, 120, 7], [560, 50, 10], [740, 190, 7], [130, 210, 6], [400, 200, 6]])}
      <g className="luminary">{at(690, 96, 0.9, Moon)}</g>
      <path d="M0 340q200-80 420-26t380-30v216H0z" fill="#3b4f9c" />
      {at(120, 360, 1.1, <Tree c="#2f7f7a" d="#256a68" />)}
      {at(700, 356, 1, <Tree c="#2f7f7a" d="#256a68" />)}
      <path d="M0 390q260-30 800-6v116H0z" fill="#2f4388" />
    </>
  ),
  sea: (
    <>
      {sky('#8fdcff', '#fff4dd', 'sc-sea')}
      <g className="luminary">{at(140, 100, 0.8, Sun)}</g>
      {at(540, 110, 0.8, <Cloud />)}
      <path d="M560 300q80-90 240-60v80H560z" fill="#8ad98a" />
      <path d="M0 290h800v210H0z" fill="#3ec1d8" />
      <path d="M0 350q50-22 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0v150H0z" fill="#2fafca" />
      <path d="M0 430q50-22 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0v70H0z" fill="#239ab6" />
    </>
  ),
  nightsea: (
    <>
      {sky('#1b2a63', '#6c66c4', 'sc-nightsea')}
      {stars([[80, 70, 10], [210, 130, 7], [330, 60, 9], [470, 150, 7], [610, 50, 8], [740, 90, 10], [130, 210, 6], [660, 200, 6]])}
      <path d="M0 290h800v210H0z" fill="#2c4a9e" />
      <path d="M0 350q50-22 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0v150H0z" fill="#264089" />
      <path d="M0 430q50-22 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0v70H0z" fill="#1f3575" />
    </>
  ),
}

export const Backdrop = ({ name, bare }: { name: SceneName; bare?: boolean }) => (
  <svg className={`scene-back ${bare ? 'scene-bare' : ''}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden>
    {backdrops[name]}
  </svg>
)

const moves = {
  breathe: { animate: { scaleY: [1, 1.05, 1], scaleX: [1, 0.98, 1] }, transition: { duration: 2.4, repeat: Infinity } },
  hop: { animate: { y: ['0%', '-16%', '0%'] }, transition: { duration: 0.7, repeat: Infinity, repeatDelay: 0.9 } },
  run: { animate: { x: ['-9%', '9%', '-9%'], y: ['0%', '-5%', '0%', '-5%', '0%'] }, transition: { duration: 1.5, repeat: Infinity } },
  shake: { animate: { rotate: [0, -4, 4, -3, 3, 0] }, transition: { duration: 0.6, repeat: Infinity, repeatDelay: 1.1 } },
  float: { animate: { y: ['0%', '-10%', '0%'], rotate: [-2, 2, -2] }, transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' as const } },
  peek: { animate: { y: ['14%', '0%', '0%', '14%'] }, transition: { duration: 2.6, repeat: Infinity } },
}

/** A living picture: a place with things in it. Tapping a thing makes it jump and says its word. */
export function Scene({ name, sprites, onTap, still = false, bare }: { name: SceneName; sprites: Sprite[]; onTap?: (say: string) => void; still?: boolean; bare?: boolean }) {
  return (
    <div className="scene">
      <Backdrop name={name} bare={bare} />
      {sprites.map((s, i) => {
        const m = s.move && !still ? moves[s.move] : undefined
        const flip = `${s.flip ? 'scaleX(-1) ' : ''}${s.flipY ? 'scaleY(-1) ' : ''}${s.squash ? 'scaleY(.32)' : ''}`
        const inner = (
          <motion.span className="sprite-move" style={{ originY: 1 }} animate={m?.animate} transition={m?.transition}>
            <span className="sprite-pic" style={{ transform: flip || undefined, transformOrigin: s.squash ? '50% 100%' : undefined }}>
              {s.pic.startsWith('art:') ? <Art id={s.pic.slice(4) as ArtId} size="100%" /> : <Pic e={s.pic} size="100%" />}
            </span>
          </motion.span>
        )
        const style = { left: `${s.x}%`, top: `${s.y - s.size}%`, height: `${s.size}%` }
        return onTap && s.say ? (
          <motion.button key={i} type="button" className="sprite" style={{ ...style, x: '-50%' }} whileTap={{ scale: 1.18, rotate: -5 }} onClick={() => onTap(s.say!)} aria-label={s.say}>
            {inner}
          </motion.button>
        ) : (
          <span key={i} className="sprite" style={{ ...style, transform: 'translateX(-50%)' }}>
            {inner}
          </span>
        )
      })}
    </div>
  )
}
