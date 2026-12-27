// Pieces of the Learning Circle world, drawn once and reused in the page backdrops, the story pictures and the
// sticker scene, so the whole app looks like one place. Each piece stands on (0, 0): x is its middle, y its feet.
import type { ReactNode } from 'react'

export const at = (x: number, y: number, s: number, node: ReactNode, key?: string | number) => (
  <g key={key} transform={`translate(${x} ${y}) scale(${s})`}>
    {node}
  </g>
)

/** The Yellow House: the school everything happens around. */
export const YellowHouse = (
  <g>
    <ellipse cx="0" cy="2" rx="120" ry="9" fill="#1c2b4f" opacity=".12" />
    <rect x="-4" y="-222" width="5" height="44" rx="2.5" fill="#a8461f" />
    <path className="flag" d="M1-220q16-8 30 0t28-2v24q-14 8-28 2T1-196z" fill="#7c5cff" />
    <path d="M-92 0v-108L0-180l92 72V0z" fill="#ffd34f" />
    <path d="M0-180l92 72V0H40z" fill="#ffc42e" opacity=".7" />
    <path d="M-112-96q-6-8 2-14L-8-188q8-6 16 0l102 78q8 6 2 14t-14 2L0-158l-98 64q-8 6-14-2z" fill="#f0503f" />
    <circle cx="0" cy="-116" r="21" fill="#fff" />
    <circle cx="0" cy="-116" r="15" fill="#7fd0ff" />
    <path d="M0-131v30M-15-116h30" stroke="#fff" strokeWidth="4" />
    <path d="M-20 0v-48a20 20 0 0140 0V0z" fill="#f0503f" />
    <path d="M-13 0v-46a13 13 0 0126 0V0z" fill="#ff7a68" />
    <circle cx="7" cy="-26" r="3" fill="#ffd34f" />
    {[-60, 60].map((x) => (
      <g key={x}>
        <rect x={x - 19} y="-74" width="38" height="40" rx="8" fill="#fff" />
        <rect x={x - 14} y="-69" width="28" height="30" rx="4" fill="#7fd0ff" />
        <path d={`M${x} -69v30M${x - 14}-54h28`} stroke="#fff" strokeWidth="4" />
        <rect x={x - 21} y="-32" width="42" height="8" rx="4" fill="#fff" />
        <circle cx={x - 12} cy="-35" r="6" fill="#ff6b8b" />
        <circle cx={x} cy="-37" r="6" fill="#fff" />
        <circle cx={x + 12} cy="-35" r="6" fill="#ff6b8b" />
      </g>
    ))}
  </g>
)

export const Tree = ({ c = '#37b26c', d = '#2a9a5a', fruit }: { c?: string; d?: string; fruit?: string }) => (
  <g>
    <ellipse cx="0" cy="1" rx="34" ry="5" fill="#1c2b4f" opacity=".12" />
    <path d="M-8 0q4-30 2-60h12q-2 30 2 60z" fill="#b0713c" />
    <path d="M2-40l18-18" stroke="#b0713c" strokeWidth="6" strokeLinecap="round" />
    <circle cx="0" cy="-92" r="46" fill={c} />
    <circle cx="-30" cy="-68" r="24" fill={c} />
    <circle cx="30" cy="-68" r="24" fill={d} />
    <path d="M0-138a46 46 0 0144 58q-10 20-40 16q24-34-4-74z" fill={d} />
    {fruit && [[-18, -96], [10, -114], [18, -82], [-34, -68], [-6, -70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill={fruit} />)}
  </g>
)

export const Pine = (
  <g>
    <rect x="-6" y="-22" width="12" height="22" fill="#8f5a30" />
    <path d="M0-120l28 48H-28zM0-92l36 50H-36zM0-62l42 46H-42z" fill="#1f8f78" />
    <path d="M0-120l28 48H0zM0-92l36 50H0zM0-62l42 46H0z" fill="#17705f" />
  </g>
)

export const Bush = ({ c = '#4cc27a' }: { c?: string }) => (
  <path d="M-46 0a20 20 0 01-4-38a24 24 0 0136-20a26 26 0 0138 8a22 22 0 0122 50z" fill={c} />
)

export const Flower = ({ c = '#fff' }: { c?: string }) => (
  <g>
    <path d="M0 0v-14" stroke="#2a9a5a" strokeWidth="3" strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((r) => (
      <circle key={r} cx="0" cy="-26" r="5" fill={c} transform={`rotate(${r} 0 -19)`} />
    ))}
    <circle cx="0" cy="-19" r="4" fill="#ffc93c" />
  </g>
)

const block = (x: number, y: number, c: string, d: string, r = 0) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="-17" y="-34" width="34" height="34" rx="6" fill={c} />
    <rect x="-17" y="-8" width="34" height="8" rx="4" fill={d} />
  </g>
)
export const Blocks = ({ letters = 'abc' }: { letters?: string }) => (
  <g fontFamily="'Andika', sans-serif" fontWeight="700" fontSize="24" fill="#fff" textAnchor="middle">
    {block(-19, 0, '#ff6b5e', '#d94c40')}
    {block(19, 0, '#2e8bff', '#1f6fd6')}
    {block(1, -34, '#ffc93c', '#dfa200', -4)}
    <text x="-19" y="-11">{letters[0]}</text>
    <text x="19" y="-11">{letters[1]}</text>
    <text x="1" y="-45">{letters[2]}</text>
  </g>
)

export const Bunting = ({ w = 300 }: { w?: number }) => {
  const n = Math.round(w / 34)
  const colors = ['#ff6b5e', '#ffc93c', '#2e8bff', '#fff', '#7c5cff', '#17b3a3']
  return (
    <g>
      <path d={`M0 0Q${w / 2} 50 ${w} 0`} fill="none" stroke="#fff" strokeWidth="3" />
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n
        const x = t * w
        const y = 4 * 25 * t * (1 - t)
        return <path key={i} d="M-11 0h22L0 24z" transform={`translate(${x} ${y}) rotate(${(0.5 - t) * 30})`} fill={colors[i % colors.length]} />
      })}
    </g>
  )
}

export const Cloud = ({ o = 1 }: { o?: number }) => (
  <g opacity={o}>
    <path d="M-70 0a26 26 0 01-2-52a40 40 0 0174-20a32 32 0 0148 22a25 25 0 0116 50z" fill="#fff" />
    <path d="M-70 0a26 26 0 01-22-22q70 14 176-6a25 25 0 01-18 28z" fill="#d9ecfb" opacity=".7" />
  </g>
)

export const Fence = ({ n = 5 }: { n?: number }) => (
  <g fill="#fff">
    <rect x="0" y="-32" width={n * 22} height="6" />
    <rect x="0" y="-16" width={n * 22} height="6" />
    {Array.from({ length: n }, (_, i) => (
      <path key={i} d={`M${i * 22 + 5} 0v-38l6-7 6 7V0z`} />
    ))}
  </g>
)

export const LilyPad = ({ flower = false }: { flower?: boolean }) => (
  <g>
    <ellipse cx="0" cy="3" rx="36" ry="12" fill="#0c6f86" opacity=".25" />
    <path d="M0 0L34-6A36 13 0 1 0 30 6z" fill="#4cc27a" />
    {flower && (
      <g transform="translate(-8 -4)">
        <path d="M0 0q-16-4-16-18q12 2 16 18zM0 0q16-4 16-18q-12 2-16 18zM0 0q-8-14 0-26q8 12 0 26z" fill="#ff9ec4" />
        <circle cx="0" cy="-3" r="4" fill="#ffc93c" />
      </g>
    )}
  </g>
)

export const Reeds = (
  <g>
    <path d="M-14 0q2-34-8-58M0 0q0-40 2-76M14 0q-2-30 10-52" stroke="#2a9a5a" strokeWidth="5" fill="none" strokeLinecap="round" />
    <rect x="-27" y="-82" width="11" height="28" rx="5.5" fill="#a4683a" transform="rotate(-10 -22 -68)" />
    <rect x="-3" y="-104" width="11" height="32" rx="5.5" fill="#a4683a" />
    <rect x="20" y="-76" width="11" height="28" rx="5.5" fill="#a4683a" transform="rotate(14 25 -62)" />
  </g>
)

export const FerrisWheel = (
  <g>
    <path d="M-44 0L0-112 44 0" fill="none" stroke="#7c5cff" strokeWidth="10" strokeLinecap="round" />
    <g className="wheel">
      <circle cx="0" cy="-112" r="82" fill="none" stroke="#ff6b5e" strokeWidth="8" />
      <circle cx="0" cy="-112" r="60" fill="none" stroke="#fff" strokeWidth="4" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d="M0-112V-194" stroke="#fff" strokeWidth="4" transform={`rotate(${i * 45} 0 -112)`} />
      ))}
      {['#ffc93c', '#17b3a3', '#2e8bff', '#e85d8f', '#ffc93c', '#17b3a3', '#2e8bff', '#e85d8f'].map((c, i) => {
        const a = (i * Math.PI) / 4
        return <circle key={i} cx={Math.sin(a) * 82} cy={-112 - Math.cos(a) * 82} r="14" fill={c} stroke="#fff" strokeWidth="4" />
      })}
    </g>
    <circle cx="0" cy="-112" r="13" fill="#ffc93c" />
  </g>
)

export const Tent = ({ a = '#ff6b5e' }: { a?: string }) => (
  <g>
    <path d="M0-146l26 10-26 10z" fill="#ffc93c" />
    <path d="M0-146v40" stroke="#fff" strokeWidth="4" />
    <path d="M-78-54h156V0H-78z" fill="#fff" />
    <path d="M-78-54h26V0h-26zM-26-54H0V0h-26zM26-54h26V0H26z" fill={a} />
    <path d="M0-112L92-50q-8 14-23 0q-12 16-23 0q-11 16-23 0q-11 16-23 0q-12 16-23 0q-11 16-23 0q-12 16-23 0q-15 14-23 0z" fill={a} />
    <path d="M0-112l-23 62q12 16 23 0zM0-112l23 62q12 16 23 0zM0-112l-69 62q-15 14-23 0z" fill="#fff" />
    <path d="M-18 0v-24a18 18 0 0136 0V0z" fill="#1f3a6e" />
  </g>
)

export const Shop = ({ c = '#ff6b5e', w = '#fff3d6', sign = '#2e8bff' }: { c?: string; w?: string; sign?: string }) => (
  <g>
    <rect x="-48" y="-128" width="96" height="128" rx="8" fill={w} />
    <rect x="-54" y="-136" width="108" height="14" rx="7" fill={sign} />
    {[-24, 24].map((x) => (
      <g key={x}>
        <rect x={x - 13} y="-112" width="26" height="28" rx="5" fill="#7fd0ff" />
        <path d={`M${x}-112v28`} stroke="#fff" strokeWidth="3" />
      </g>
    ))}
    <rect x="-40" y="-52" width="44" height="34" rx="5" fill="#7fd0ff" />
    <rect x="12" y="-52" width="28" height="52" rx="5" fill={sign} />
    <path d="M-54-72h108l6 18q-9 10-19 0q-10 10-20 0q-10 10-21 0q-10 10-20 0q-11 10-20 0q-11 10-20 0z" fill={c} />
    <path d="M-34-72h20l-5 18q-11 10-20 0zM8-72h20l5 18q-10 10-20 0z" fill="#fff" />
  </g>
)

export const Train = (
  <g fontFamily="'Andika', sans-serif" fontWeight="700" fontSize="34" fill="#fff" textAnchor="middle">
    {['c', 'a', 't'].map((l, i) => (
      <g key={l} transform={`translate(${i * 72} 0)`}>
        <path d="M30-16h16" stroke="#1f3a6e" strokeWidth="6" />
        <rect x="-30" y="-58" width="60" height="46" rx="8" fill={['#ff6b5e', '#ffc93c', '#17b3a3'][i]} />
        <text y="-24">{l}</text>
        <circle cx="-16" cy="-9" r="10" fill="#1f3a6e" />
        <circle cx="16" cy="-9" r="10" fill="#1f3a6e" />
        <circle cx="-16" cy="-9" r="4" fill="#fff" />
        <circle cx="16" cy="-9" r="4" fill="#fff" />
      </g>
    ))}
    <g transform="translate(222 0)">
      <rect x="-32" y="-88" width="40" height="76" rx="8" fill="#e8483f" />
      <rect x="-24" y="-78" width="24" height="24" rx="5" fill="#bfe6ff" />
      <rect x="-4" y="-56" width="56" height="44" rx="14" fill="#ff6b5e" />
      <path d="M28-56v-20h-6v-10h24v10h-6v20z" fill="#1f3a6e" />
      <rect x="-38" y="-94" width="52" height="10" rx="5" fill="#1f3a6e" />
      <circle cx="50" cy="-36" r="6" fill="#ffc93c" />
      {[-16, 12, 38].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-9" r="11" fill="#1f3a6e" />
          <circle cx={x} cy="-9" r="4.5" fill="#fff" />
        </g>
      ))}
    </g>
  </g>
)

/** A reading den: a big tree with a lantern and a pile of books. */
export const BookPile = (
  <g>
    <rect x="-52" y="-18" width="104" height="18" rx="5" fill="#ff6b5e" />
    <rect x="-46" y="-14" width="92" height="10" rx="2" fill="#fff8ea" />
    <rect x="-44" y="-36" width="92" height="18" rx="5" fill="#17b3a3" />
    <rect x="-38" y="-32" width="80" height="10" rx="2" fill="#fff8ea" />
    <rect x="-50" y="-54" width="88" height="18" rx="5" fill="#ffc93c" />
    <rect x="-44" y="-50" width="76" height="10" rx="2" fill="#fff8ea" />
    <path d="M0-60Q-24-78-50-70v-34q26-8 50 10q24-18 50-10v34q-26-8-50 10z" fill="#fff" />
    <path d="M0-60v-34" stroke="#cfd9ec" strokeWidth="4" />
    <path d="M-40-92q16-2 30 6M-40-82q16-2 30 6M40-92q-16-2-30 6M40-82q-16-2-30 6" stroke="#cfd9ec" strokeWidth="3" fill="none" strokeLinecap="round" />
  </g>
)

export const Moon = (
  <g>
    <circle r="62" fill="#fff3c4" opacity=".16" />
    <circle r="44" fill="#ffe9a0" />
    <circle cx="-14" cy="-12" r="8" fill="#f5d777" />
    <circle cx="14" cy="8" r="11" fill="#f5d777" />
    <circle cx="-12" cy="20" r="5" fill="#f5d777" />
  </g>
)

export const Sun = (
  <g>
    <g className="sun-rays" stroke="#ffc93c" strokeWidth="9" strokeLinecap="round">
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M0-62v-16" transform={`rotate(${i * 30})`} />
      ))}
    </g>
    <circle r="46" fill="#ffc93c" />
    <circle cx="-15" cy="-5" r="4.5" fill="#1c2b4f" />
    <circle cx="15" cy="-5" r="4.5" fill="#1c2b4f" />
    <path d="M-14 11q14 13 28 0" stroke="#1c2b4f" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <circle cx="-26" cy="7" r="6" fill="#ff8f6b" opacity=".7" />
    <circle cx="26" cy="7" r="6" fill="#ff8f6b" opacity=".7" />
  </g>
)

export const stars = (points: [number, number, number][]) =>
  points.map(([x, y, r], i) => (
    <path key={i} className="twinkle" style={{ animationDelay: `${(i % 5) * 0.7}s` }} d={`M${x} ${y - r}q${r * 0.2} ${r * 0.8} ${r} ${r}q-${r * 0.8} ${r * 0.2}-${r} ${r}q-${r * 0.2}-${r * 0.8}-${r}-${r}q${r * 0.8}-${r * 0.2} ${r}-${r}z`} fill="#fff3c4" />
  ))
