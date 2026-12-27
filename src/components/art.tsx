import type { ReactNode } from 'react'
import { picUrl } from './Pic'

// Hand-drawn pictures for words that have no good emoji. Same flat, round style as Pip.
export type ArtId =
  | 'mat' | 'pat' | 'fat' | 'cot' | 'jug' | 'fan' | 'fig' | 'sat' | 'vat' | 'jam' | 'tap' | 'wag' | 'men' | 'fed' | 'peg'
  | 'beg' | 'zip' | 'dig' | 'big' | 'mop' | 'top' | 'bun' | 'gum' | 'sum' | 'path' | 'lamp' | 'ink' | 'up' | 'under'
  | 'igloo' | 'quilt' | 'quack' | 'pit' | 'greencoat' | 'kid' | 'tim' | 'dad'

/** One of the illustration set's pictures, placed inside a drawing, so scenes match the rest of the app. */
const pic = (e: string, x: number, y: number, size: number, transform?: string) => (
  <image href={picUrl(e)} x={x} y={y} width={size} height={size} transform={transform} />
)
/** A whole person: a head from the picture set on a simple dressed body. */
const person = (head: string, shirt: string, legs: string, tall = false) => (
  <g>
    <ellipse cx="50" cy="96" rx="24" ry="4" fill="rgba(29,43,68,.14)" />
    <path d={tall ? 'M42 70v22M58 70v22' : 'M42 78v14M58 78v14'} stroke={legs} strokeWidth="12" />
    <path d="M36 95h12M52 95h12" stroke="#1c2b4f" strokeWidth="7" strokeLinecap="round" />
    <path d="M32 54L20 70M68 54l12 16" stroke="#c68863" strokeWidth="8" strokeLinecap="round" />
    <path d={`M34 48q16-6 32 0q8 4 6 14l-3 ${tall ? 16 : 20}q-19 5-38 0l-3-${tall ? 16 : 20}q-2-10 6-14z`} fill={shirt} />
    <path d="M31 55l-4 6M69 55l4 6" stroke={shirt} strokeWidth="11" strokeLinecap="round" />
    {tall ? pic(head, 29, 4, 42) : pic(head, 24, 0, 52)}
  </g>
)
const lines = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const art: Record<ArtId, ReactNode> = {
  jug: (
    <g>
      <ellipse cx="46" cy="90" rx="30" ry="5" fill="rgba(29,43,68,.12)" />
      <path d="M26 34h40q8 4 8 14v32q0 8-8 8H34q-8 0-8-8z" fill="#4cb5f5" />
      <path d="M26 34q0-12 20-12t20 12z" fill="#2f95d6" />
      <path d="M74 44q22 2 20 24t-20 14" stroke="#2f95d6" strokeWidth="9" fill="none" strokeLinecap="round" />
      <ellipse cx="44" cy="60" rx="12" ry="18" fill="#fff" opacity=".28" />
      <path d="M34 18q12-8 24 0" stroke="#2f95d6" strokeWidth="6" fill="none" strokeLinecap="round" />
    </g>
  ),
  fan: (
    <g>
      <rect x="40" y="76" width="20" height="10" rx="4" fill="#52627d" />
      <rect x="46" y="58" width="8" height="22" fill="#52627d" />
      <circle cx="50" cy="38" r="32" fill="#e8f4ff" stroke="#52627d" strokeWidth="5" />
      <g fill="#4cb5f5">
        <path d="M50 38q-6-24 6-26q8 8-6 26z" />
        <path d="M50 38q22-10 28 2q-4 10-28-2z" />
        <path d="M50 38q-14 20-26 14q-2-10 26-14z" />
      </g>
      <circle cx="50" cy="38" r="6" fill="#52627d" />
    </g>
  ),
  fig: (
    <g>
      <ellipse cx="50" cy="92" rx="28" ry="5" fill="rgba(29,43,68,.12)" />
      <path d="M50 26q-26 6-26 38q0 24 26 28q26-4 26-28q0-32-26-38z" fill="#8a5cd0" />
      <path d="M50 26q-14 8-14 36q0 20 14 30q-18-4-18-30q0-26 18-36z" fill="#6f3fb8" opacity=".6" />
      <ellipse cx="62" cy="56" rx="6" ry="14" fill="#fff" opacity=".25" />
      <path d="M50 26q0-10 6-14" stroke="#5a8a2a" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M56 14q16-8 22 4q-12 8-22-4z" fill="#6fcf3a" />
    </g>
  ),
  cot: (
    <g>
      <rect x="10" y="30" width="80" height="48" rx="8" fill="#ffe9b8" stroke="#d99a3a" strokeWidth="4" />
      <path d="M24 30v48M38 30v48M52 30v48M66 30v48M80 30v48" stroke="#d99a3a" strokeWidth="4" strokeLinecap="round" />
      <rect x="6" y="22" width="88" height="10" rx="5" fill="#d99a3a" />
      <rect x="6" y="74" width="88" height="9" rx="4.5" fill="#d99a3a" />
      <path d="M10 86v8M90 86v8" stroke="#a8701f" strokeWidth="6" strokeLinecap="round" />
      <path d="M16 56q14 -8 28 0t28 0t12 0v18H16Z" fill="#7cc4ff" opacity=".9" />
      <circle cx="30" cy="58" r="3" fill="#fff" opacity=".8" />
      <circle cx="58" cy="60" r="3" fill="#fff" opacity=".8" />
    </g>
  ),
  mat: (
    <g>
      <path d="M14 38 L86 38 L97 78 L3 78 Z" fill="#b8642c" />
      <path d="M20 44 L80 44 L89 72 L11 72 Z" fill="#f0a95e" />
      <path d="M26 50 L74 50 L80 66 L20 66 Z" fill="#c8773a" />
      <path d="M33 56 L67 56 L70 61 L30 61 Z" fill="#ffd993" />
      <path d="M8 78v9M20 78v9M32 78v9M44 78v9M56 78v9M68 78v9M80 78v9M92 78v9" stroke="#a85f2a" strokeWidth="3.4" strokeLinecap="round" />
    </g>
  ),
  pat: (
    <g>
      <ellipse cx="50" cy="91" rx="30" ry="5" fill="rgba(29,43,68,.12)" />
      <circle cx="31" cy="52" r="9" fill="#f0b64a" />
      <circle cx="69" cy="52" r="9" fill="#f0b64a" />
      <circle cx="50" cy="68" r="25" fill="#ffd98a" />
      <circle cx="41" cy="68" r="3.6" fill="#1d2b44" />
      <circle cx="59" cy="68" r="3.6" fill="#1d2b44" />
      <circle cx="35" cy="76" r="4.5" fill="#ff9aa2" opacity=".7" />
      <circle cx="65" cy="76" r="4.5" fill="#ff9aa2" opacity=".7" />
      <path d="M44 77q6 6 12 0" stroke="#1d2b44" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <g transform="rotate(-10 50 28)">
        <ellipse cx="50" cy="30" rx="23" ry="12" fill="#ffc7a2" />
        <ellipse cx="29" cy="25" rx="7" ry="5" fill="#ffc7a2" />
      </g>
      <path d="M14 24q-5 6 0 12M86 24q5 6 0 12" stroke="#4cb5f5" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    </g>
  ),
  fat: (
    <g>
      <path d="M20 42L24 12L44 30Z" fill="#ff9d4d" />
      <path d="M80 42L76 12L56 30Z" fill="#ff9d4d" />
      <path d="M26 34L27 22L36 31Z" fill="#ffb6bf" />
      <path d="M74 34L73 22L64 31Z" fill="#ffb6bf" />
      <ellipse cx="50" cy="62" rx="41" ry="32" fill="#ff9d4d" />
      <ellipse cx="50" cy="73" rx="27" ry="19" fill="#ffe3c2" />
      <path d="M44 33v8M50 31v10M56 33v8" stroke="#e0742b" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="37" cy="52" r="4.2" fill="#1d2b44" />
      <circle cx="63" cy="52" r="4.2" fill="#1d2b44" />
      <circle cx="38.4" cy="50.6" r="1.4" fill="#fff" />
      <circle cx="64.4" cy="50.6" r="1.4" fill="#fff" />
      <path d="M46 58h8l-4 5Z" fill="#ff7a8a" />
      <path d="M50 63q-4 5 -8 3M50 63q4 5 8 3" stroke="#1d2b44" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M22 60l-12-2M22 65l-12 3M78 60l12-2M78 65l12 3" stroke="#1d2b44" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="31" cy="93" rx="12" ry="6" fill="#ffe3c2" />
      <ellipse cx="69" cy="93" rx="12" ry="6" fill="#ffe3c2" />
    </g>
  ),
  sat: (
    <g>
      <ellipse cx="50" cy="93" rx="32" ry="5" fill="rgba(29,43,68,.12)" />
      <rect x="26" y="8" width="48" height="52" rx="10" fill="#2e8bff" />
      <rect x="33" y="15" width="34" height="38" rx="6" fill="#74b5ff" />
      <path d="M28 66v26M72 66v26" stroke="#1f66c4" strokeWidth="7" strokeLinecap="round" />
      {pic('🧸', 24, 14, 52)}
      <rect x="20" y="60" width="60" height="12" rx="6" fill="#1f66c4" />
      <ellipse cx="40" cy="63" rx="8" ry="6" fill="#c98a4b" />
      <ellipse cx="60" cy="63" rx="8" ry="6" fill="#c98a4b" />
    </g>
  ),
  vat: (
    <g>
      <ellipse cx="50" cy="93" rx="40" ry="5" fill="rgba(29,43,68,.12)" />
      <path d="M10 40h80l-6 46q-1 6-8 6H24q-7 0-8-6z" fill="#8f9bb3" />
      <path d="M10 40h80l-1.5 11h-77z" fill="#71809c" />
      <ellipse cx="50" cy="40" rx="42" ry="11" fill="#b9c3d6" />
      <ellipse cx="50" cy="41" rx="35" ry="8" fill="#2fb86a" />
      <circle cx="38" cy="33" r="7" fill="#6fdc9a" />
      <circle cx="56" cy="29" r="9" fill="#6fdc9a" />
      <circle cx="68" cy="37" r="5" fill="#6fdc9a" />
      <circle cx="46" cy="14" r="4" fill="#6fdc9a" />
      <circle cx="54" cy="26" r="2.5" fill="#fff" opacity=".8" />
      <path d="M22 58l3 24" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".35" />
    </g>
  ),
  jam: (
    <g>
      <ellipse cx="50" cy="93" rx="30" ry="5" fill="rgba(29,43,68,.12)" />
      <path d="M22 34q0-8 8-8h40q8 0 8 8v48q0 10-10 10H32q-10 0-10-10z" fill="#e8304a" />
      <path d="M22 34q0-8 8-8h40q8 0 8 8v5H22z" fill="#ff8b9a" />
      <rect x="24" y="10" width="52" height="17" rx="6" fill="#ffc93c" />
      <path d="M34 10v17M46 10v17M58 10v17" stroke="#f2ae14" strokeWidth="4" />
      <rect x="29" y="46" width="42" height="34" rx="6" fill="#fff8ea" />
      {pic('🍓', 36, 49, 28)}
    </g>
  ),
  tap: (
    <g>
      <rect x="40" y="6" width="26" height="8" rx="4" fill="#e8483f" />
      <rect x="49" y="10" width="8" height="16" fill="#8f9bb3" />
      <path d="M8 26h62q20 0 20 20v14H70v-8q0-6-6-6H8z" fill="#b9c3d6" />
      <path d="M8 38h56q12 0 12 14v8h-6v-8q0-6-6-6H8z" fill="#8f9bb3" />
      <rect x="4" y="20" width="12" height="34" rx="5" fill="#71809c" />
      <rect x="66" y="58" width="28" height="7" rx="3.5" fill="#71809c" />
      <path d="M80 70q9 13 0 18q-9-5 0-18z" fill="#4cb5f5" />
      <path d="M80 91v3" stroke="#4cb5f5" strokeWidth="5" strokeLinecap="round" />
    </g>
  ),
  wag: (
    <g>
      {pic('🐕', 6, 14, 76)}
      <g stroke="#2e8bff" strokeWidth="4.5" {...lines}>
        <path d="M82 22q8 8 6 19" />
        <path d="M90 14q11 12 7 29" />
      </g>
    </g>
  ),
  men: (
    <g>
      {pic('👨🏾', 0, 12, 46)}
      {pic('👨🏻', 54, 12, 46)}
      {pic('👨🏽‍🦱', 24, 36, 54)}
    </g>
  ),
  fed: (
    <g>
      {pic('👶🏽', 2, 6, 62)}
      {pic('🥣', 46, 48, 48)}
      {pic('🥄', 40, 32, 34, 'rotate(-28 57 49)')}
    </g>
  ),
  peg: (
    <g>
      <path d="M4 34q46 10 92 0" stroke="#5b6785" strokeWidth="4" {...lines} />
      <path d="M38 8h11v82q-11 0-11-10z" fill="#f0a95e" />
      <path d="M51 8h11v72q0 10-11 10z" fill="#d98a3a" />
      <rect x="33" y="40" width="34" height="9" rx="4.5" fill="#8f9bb3" />
      <circle cx="50" cy="44.5" r="4" fill="#71809c" />
      <path d="M44 72h12v18H44z" fill="#fff" opacity=".25" />
    </g>
  ),
  beg: (
    <g>
      {pic('🐶', 0, 34, 60)}
      <path d="M48 8h42q8 0 8 8v22q0 8-8 8H66L54 58l2-12h-8q-8 0-8-8V16q0-8 8-8z" fill="#e4f0ff" />
      {pic('🦴', 54, 12, 30)}
    </g>
  ),
  zip: (
    <g>
      <path d="M16 8h26v84H16zM58 8h26v84H58z" fill="#2e8bff" />
      <path d="M42 8L50 46 58 8z" fill="#cfe3ff" />
      <path d="M42 8l8 40M58 8l-8 40" stroke="#ffc93c" strokeWidth="6" strokeDasharray="4 4" />
      <path d="M50 58v34" stroke="#ffc93c" strokeWidth="12" strokeDasharray="4 4" />
      <path d="M42 8h0M42 92V50h16v42z" fill="none" />
      <rect x="40" y="42" width="20" height="18" rx="5" fill="#8f9bb3" />
      <rect x="45" y="56" width="10" height="24" rx="5" fill="#b9c3d6" />
      <circle cx="50" cy="73" r="2.6" fill="#5b6785" />
    </g>
  ),
  dig: (
    <g>
      <path d="M4 92q10-22 30-22t24 22z" fill="#a4683a" />
      <path d="M14 92q8-13 20-13t16 13z" fill="#8a5430" />
      <circle cx="30" cy="66" r="4" fill="#a4683a" />
      <circle cx="42" cy="58" r="3" fill="#a4683a" />
      <g transform="rotate(28 62 50)">
        <rect x="58" y="10" width="8" height="50" rx="4" fill="#f0a95e" />
        <rect x="50" y="6" width="24" height="9" rx="4.5" fill="#e8483f" />
        <path d="M46 56h32v16q0 16-16 24q-16-8-16-24z" fill="#8f9bb3" />
        <path d="M62 56h16v16q0 16-16 24z" fill="#71809c" />
      </g>
    </g>
  ),
  big: (
    <g>
      {pic('🐘', 14, 0, 86)}
      {pic('🐁', 0, 68, 27)}
    </g>
  ),
  mop: (
    <g>
      <rect x="46" y="4" width="8" height="54" rx="4" fill="#f0a95e" />
      <rect x="32" y="52" width="36" height="12" rx="6" fill="#2e8bff" />
      <path d="M34 62h32l10 28q-6 5-10 0q-5 6-10 0q-6 6-12 0q-5 6-10 0q-4 5-10 0z" fill="#cfe3ff" />
      <path d="M42 66l-6 22M50 66v22M58 66l6 22" stroke="#9cc4ff" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M12 94q38-7 76 0" stroke="#4cb5f5" strokeWidth="4" opacity=".6" {...lines} />
    </g>
  ),
  top: (
    <g>
      <ellipse cx="50" cy="94" rx="22" ry="4" fill="rgba(29,43,68,.12)" />
      <rect x="46" y="6" width="8" height="20" rx="4" fill="#1f3a6e" />
      <circle cx="50" cy="8" r="7" fill="#e8483f" />
      <path d="M12 42q0-20 38-20t38 20q0 8-38 50Q12 50 12 42z" fill="#7c5cff" />
      <path d="M12 42q0-6 5-10h66q5 4 5 10q0 3-5 9H17q-5-6-5-9z" fill="#ffc93c" />
      <path d="M27 64h46q-6 8-13 16H40q-7-8-13-16z" fill="#17b3a3" />
      <path d="M3 62q3 12 12 18M97 62q-3 12-12 18" stroke="#2e8bff" strokeWidth="4" {...lines} />
    </g>
  ),
  bun: (
    <g>
      <ellipse cx="50" cy="86" rx="38" ry="6" fill="rgba(29,43,68,.12)" />
      <path d="M8 58q0-36 42-36t42 36q0 8-8 8H16q-8 0-8-8z" fill="#f0a24a" />
      <path d="M12 66h76q4 0 3 6q-2 13-15 13H24Q11 85 9 72q-1-6 3-6z" fill="#ffd993" />
      <path d="M20 46q6-14 22-16" stroke="#ffd08a" strokeWidth="6" {...lines} />
      <g fill="#fff3d6">
        <ellipse cx="52" cy="34" rx="4" ry="2.5" transform="rotate(-20 52 34)" />
        <ellipse cx="66" cy="42" rx="4" ry="2.5" transform="rotate(25 66 42)" />
        <ellipse cx="44" cy="46" rx="4" ry="2.5" />
        <ellipse cx="78" cy="54" rx="4" ry="2.5" transform="rotate(35 78 54)" />
        <ellipse cx="60" cy="54" rx="4" ry="2.5" transform="rotate(-15 60 54)" />
      </g>
    </g>
  ),
  gum: (
    <g>
      {pic('😚', 0, 4, 70)}
      <circle cx="66" cy="66" r="29" fill="#ff8fc0" />
      <circle cx="66" cy="66" r="29" fill="#ff6fae" opacity=".25" />
      <ellipse cx="56" cy="54" rx="8" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 56 54)" />
    </g>
  ),
  sum: (
    <g>
      <rect x="4" y="14" width="92" height="66" rx="10" fill="#2a7d5b" />
      <rect x="4" y="14" width="92" height="66" rx="10" fill="none" stroke="#c98a4b" strokeWidth="7" />
      <text x="50" y="58" textAnchor="middle" fontSize="30" fontWeight="700" fill="#fff" fontFamily="'Andika', sans-serif">
        1+2=3
      </text>
      <rect x="62" y="78" width="16" height="5" rx="2.5" fill="#fff" />
    </g>
  ),
  path: (
    <g>
      <rect x="2" y="2" width="96" height="96" rx="20" fill="#8fdc84" />
      <path d="M2 34q24-14 48-6t48-4V22Q98 2 78 2H22Q2 2 2 22z" fill="#a8dcff" />
      <path d="M30 98q-4-22 18-32t-2-22q-8-5 4-14h8q-6 9 4 14q22 12 6 28q-10 12 2 26z" fill="#ffe2a6" />
      <circle cx="18" cy="56" r="4" fill="#fff" />
      <circle cx="84" cy="50" r="4" fill="#ff8fa3" />
      <circle cx="16" cy="82" r="4" fill="#ffc93c" />
      <circle cx="86" cy="80" r="4" fill="#fff" />
    </g>
  ),
  lamp: (
    <g>
      <ellipse cx="50" cy="93" rx="28" ry="5" fill="rgba(29,43,68,.12)" />
      <path d="M20 46L4 84h92L80 46z" fill="#ffe58a" opacity=".5" />
      <rect x="46" y="44" width="8" height="42" fill="#8f9bb3" />
      <rect x="30" y="84" width="40" height="9" rx="4.5" fill="#5b6785" />
      <path d="M34 8h32l18 38q-34 9-68 0z" fill="#ff6b5e" />
      <path d="M34 8h12L36 48q-10-.5-20-2z" fill="#ff958b" />
      <ellipse cx="50" cy="48" rx="15" ry="4" fill="#fff3c4" />
    </g>
  ),
  ink: (
    <g>
      <ellipse cx="50" cy="93" rx="32" ry="5" fill="rgba(29,43,68,.12)" />
      <path d="M18 52q0-12 14-14h36q14 2 14 14v28q0 12-12 12H30q-12 0-12-12z" fill="#cfe3ff" />
      <path d="M22 62h56v18q0 9-9 9H31q-9 0-9-9z" fill="#2e4fd0" />
      <rect x="34" y="26" width="32" height="14" rx="5" fill="#1f3a6e" />
      <path d="M58 30Q64 4 92 2Q90 26 64 34z" fill="#ff6b5e" />
      <path d="M58 34Q70 14 90 4" stroke="#fff" strokeWidth="2.5" {...lines} />
    </g>
  ),
  up: (
    <g>
      <path d="M22 96V48H8L31 16l23 32H40v48z" fill="#2fb86a" />
      <path d="M22 96V48H8L31 16v80z" fill="#6fdc9a" />
      {pic('🚀', 46, 4, 50)}
    </g>
  ),
  under: (
    <g>
      <rect x="4" y="26" width="92" height="13" rx="6" fill="#d98a3a" />
      <rect x="4" y="26" width="92" height="6" rx="3" fill="#f0a95e" />
      <path d="M16 39v52M84 39v52" stroke="#b8702a" strokeWidth="9" strokeLinecap="round" />
      {pic('🐈', 27, 46, 46)}
    </g>
  ),
  igloo: (
    <g>
      <path d="M2 84h96v8H2z" fill="#dcefff" />
      <path d="M8 86q0-60 42-60t42 60z" fill="#eaf6ff" />
      <g stroke="#a9d3f5" strokeWidth="3.5" {...lines}>
        <path d="M12 66q38-10 76 0M20 46q30-8 60 0M50 27v14M34 43l-3 18M66 43l3 18M22 64v20M78 64v20" />
      </g>
      <path d="M32 86V72q0-18 18-18t18 18v14z" fill="#a9d3f5" />
      <path d="M39 86V74q0-12 11-12t11 12v12z" fill="#1f3a6e" />
    </g>
  ),
  quilt: (
    <g>
      <rect x="6" y="10" width="88" height="80" rx="10" fill="#fff" />
      {['#ff6b5e', '#ffc93c', '#17b3a3', '#7c5cff', '#2e8bff', '#ff8fc0', '#2fb86a', '#f29a12', '#ff6b5e'].map((c, i) => (
        <g key={i} transform={`translate(${10 + (i % 3) * 27.3} ${14 + Math.floor(i / 3) * 24.7})`}>
          <rect width="25.3" height="22.7" rx="4" fill={c} />
          <path d="M12.6 5l6 6.3-6 6.4-6-6.400z" fill="#fff" opacity=".65" />
        </g>
      ))}
    </g>
  ),
  quack: (
    <g>
      {pic('🦆', 28, 26, 70)}
      <g stroke="#f29a12" strokeWidth="5" {...lines}>
        <path d="M24 34l-11-8M21 47H6M24 60l-11 7" />
      </g>
    </g>
  ),
  pit: (
    <g>
      <path d="M4 40q46-16 92 0l-7 48q-39 10-78 0z" fill="#8a5430" />
      <path d="M4 40q8 8 14 2t14 4t16 0t16 1t14-4t18-3l-3 18q-44 12-86 0z" fill="#a4683a" />
      <path d="M2 42q3-8 8-3t8-1t9 2M98 42q-3-8-8-3t-8-1t-9 2" stroke="#5cc45a" strokeWidth="5" {...lines} />
    </g>
  ),
  kid: person('🧒🏽', '#ffc93c', '#2e6fd6'),
  tim: person('👦🏽', '#ff6b5e', '#1f3a6e'),
  dad: person('👨🏽', '#17b3a3', '#5b6785', true),
  greencoat: (
    <g>
      <path d="M34 8h32l18 12 12 44-14 4-6-22v44H24V46l-6 22-14-4 12-44z" fill="#2fb86a" />
      <path d="M34 8l16 18L66 8z" fill="#fff" />
      <path d="M50 26v64" stroke="#1f9454" strokeWidth="4" />
      <path d="M34 8l16 18-10 10-16-22zM66 8L50 26l10 10 16-22z" fill="#1f9454" />
      <circle cx="57" cy="48" r="3" fill="#ffc93c" />
      <circle cx="57" cy="62" r="3" fill="#ffc93c" />
      <circle cx="57" cy="76" r="3" fill="#ffc93c" />
    </g>
  ),
}

export function Art({ id, size }: { id: ArtId; size: number | string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      {art[id]}
    </svg>
  )
}
