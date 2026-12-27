import type { ReactNode } from 'react'
import { at, Blocks, BookPile, Bunting, Bush, Cloud, Fence, FerrisWheel, Flower, LilyPad, Moon, Pine, Reeds, Shop, stars, Sun, Tent, Train, Tree, YellowHouse } from './shapes'
import type { Tab } from './TabShell'

// The world around the Yellow House. Each tab is a place in it: the school garden (A to Z), the pond (Sounds), the
// town with its word train (Words), the fairground (Games) and the reading tree at night (Books). Lessons happen on
// the hills nearby. Everything is made from the pieces in shapes.tsx.

interface Place {
  /** Sky, top and bottom. */
  sky: [string, string]
  /** What the page stands on, all the way down. */
  ground: string
  /** The darker edge used under things standing on that ground. */
  deep: string
  picture: ReactNode
}

// Pictures are 1200 by 400 and are cropped at the sides on narrow screens, so what matters sits between 330 and 870.
export const places: Record<Tab, Place> = {
  abc: {
    sky: ['#58c0ff', '#d3f1ff'],
    ground: '#5fbf5a',
    deep: '#459e44',
    picture: (
      <>
        {at(560, 120, 0.85, Sun)}
        <g className="drift">{at(330, 110, 0.9, <Cloud />)}</g>
        <g className="drift slow">{at(830, 78, 0.62, <Cloud o={0.9} />)}</g>
        <path d="M0 280q210-100 460-36t380-26t360-20v220H0z" fill="#a8e38b" />
        {at(170, 296, 1, Pine)}
        {at(236, 300, 0.8, Pine)}
        {at(1000, 270, 1.25, <Tree c="#5cc873" d="#3fae60" />)}
        <path d="M0 330q240-60 560-26t640-30v150H0z" fill="#82d26c" />
        {at(720, 326, 1.12, YellowHouse)}
        {at(890, 330, 1.05, <Tree fruit="#ff6b5e" />)}
        {at(470, 336, 0.9, <Tree />)}
        {at(560, 340, 0.7, <Bush />)}
        {at(935, 344, 0.9, <Fence n={9} />)}
        {at(80, 352, 0.95, <Fence n={12} />)}
        <path d="M700 326q-10 34-90 74h170q-46-40-44-74z" fill="#ffe6ae" />
        {at(842, 366, 0.9, <Blocks />)}
        {[[380, 356, '#fff'], [430, 372, '#ffc93c'], [516, 360, '#ff8fb0'], [900, 372, '#ffc93c'], [1060, 366, '#fff'], [300, 374, '#ff8fb0'], [160, 380, '#ffc93c']].map(([x, y, c]) =>
          at(x as number, y as number, 0.9, <Flower c={c as string} />, `f${x}`),
        )}
      </>
    ),
  },
  sounds: {
    sky: ['#6fd3f2', '#dcf8f4'],
    ground: '#1a9bb2',
    deep: '#127b90',
    picture: (
      <>
        {at(520, 120, 0.8, Sun)}
        <g className="drift">{at(640, 86, 0.8, <Cloud />)}</g>
        <path d="M0 250q240-90 520-30t680-40v220H0z" fill="#a8e38b" />
        {at(330, 262, 1.05, <Tree />)}
        {at(420, 262, 0.7, <Tree c="#5cc873" d="#3fae60" />)}
        {at(900, 246, 1, Pine)}
        {at(965, 250, 0.78, Pine)}
        {at(1080, 252, 1.1, <Tree c="#5cc873" d="#3fae60" />)}
        {at(180, 270, 0.55, YellowHouse)}
        <path d="M0 286q600-46 1200 0v120H0z" fill="#46c8da" />
        <path className="wave" d="M-200 330q100-16 200 0t200 0t200 0t200 0t200 0t200 0t200 0v90H-200z" fill="#2bb1c7" />
        <path className="wave back" d="M-200 372q100-16 200 0t200 0t200 0t200 0t200 0t200 0t200 0v60H-200z" fill="#1a9bb2" />
        {at(560, 330, 1.1, <LilyPad flower />)}
        {at(760, 326, 1.35, <LilyPad />)}
        {at(690, 372, 1, <LilyPad flower />)}
        {at(960, 350, 1.2, <LilyPad flower />)}
        {at(300, 356, 1.1, <LilyPad />)}
        {at(410, 330, 1.25, Reeds)}
        {at(880, 330, 1.2, Reeds)}
        {at(130, 330, 1.3, Reeds)}
      </>
    ),
  },
  words: {
    sky: ['#a99bff', '#ffe5d6'],
    ground: '#7a62e8',
    deep: '#5b45c2',
    picture: (
      <>
        {at(640, 110, 0.8, Sun)}
        <g className="drift">{at(420, 90, 0.8, <Cloud />)}</g>
        <path d="M0 270q260-80 560-30t640-30v200H0z" fill="#c6b8ff" />
        {at(110, 300, 1.1, <Shop c="#17b3a3" sign="#f29a12" w="#fff" />)}
        {at(240, 300, 1.35, <Shop />)}
        {at(370, 300, 1.15, <Shop c="#2e8bff" sign="#e85d8f" w="#e6f3ff" />)}
        {at(880, 300, 1.3, <Shop c="#f29a12" sign="#17b3a3" w="#fff" />)}
        {at(1010, 300, 1.1, <Shop c="#e85d8f" sign="#2e8bff" w="#fff3d6" />)}
        {at(1130, 300, 1.35, <Shop c="#2fb86a" sign="#ff6b5e" w="#fff" />)}
        {at(470, 302, 0.9, <Tree c="#5cc873" d="#3fae60" />)}
        {at(790, 302, 0.85, <Tree fruit="#ffc93c" />)}
        <path d="M0 296q600-20 1200 0v110H0z" fill="#9a86f5" />
        <path d="M0 352h1200" stroke="#5b45c2" strokeWidth="6" />
        <path d="M6 360h1200" stroke="#5b45c2" strokeWidth="10" strokeDasharray="12 26" />
        <g className="chug">{at(500, 350, 1.12, Train)}</g>
      </>
    ),
  },
  games: {
    sky: ['#ffc861', '#fff1cf'],
    ground: '#f49a24',
    deep: '#cf7a0c',
    picture: (
      <>
        {at(420, 132, 0.75, Sun)}
        <g className="drift">{at(560, 82, 0.72, <Cloud />)}</g>
        <path d="M0 276q240-70 560-26t640-26v200H0z" fill="#ffdf97" />
        {at(330, 306, 0.9, <Tree c="#5cc873" d="#3fae60" />)}
        {at(960, 316, 1.12, FerrisWheel)}
        {at(700, 322, 1.35, <Tent />)}
        {at(520, 330, 1.05, <Tent a="#17b3a3" />)}
        {at(160, 326, 1.25, <Tent a="#7c5cff" />)}
        {at(1110, 312, 1, <Tree fruit="#ff6b5e" />)}
        {at(20, 60, 1, <Bunting w={420} />)}
        {at(440, 60, 1, <Bunting w={360} />)}
        {at(800, 60, 1, <Bunting w={400} />)}
        <path d="M0 326q600-34 1200 0v90H0z" fill="#f9b34b" />
        {at(840, 356, 0.95, <Blocks />)}
        {at(420, 352, 0.7, <Bush c="#5cc873" />)}
      </>
    ),
  },
  books: {
    sky: ['#17245c', '#6a63c9'],
    ground: '#26397f',
    deep: '#18265c',
    picture: (
      <>
        {stars([[120, 70, 9], [250, 150, 7], [390, 60, 10], [520, 120, 7], [640, 50, 9], [780, 140, 7], [1130, 80, 9], [1060, 190, 7], [60, 190, 6], [330, 220, 6]])}
        {at(940, 104, 1, Moon)}
        <path d="M0 280q220-90 520-30t680-30v200H0z" fill="#4a57ad" />
        {at(200, 306, 0.72, YellowHouse)}
        {at(330, 310, 1, <Tree c="#2f8f86" d="#24756f" />)}
        {at(1080, 300, 1.1, <Tree c="#2f8f86" d="#24756f" />)}
        <path d="M0 330q600-50 1200 0v90H0z" fill="#33458f" />
        {at(770, 344, 1.75, <Tree c="#37a08f" d="#2b8278" />)}
        <path d="M720 236q-4 24 0 30" stroke="#ffe9a0" strokeWidth="3" fill="none" />
        <circle cx="720" cy="276" r="34" fill="#ffe9a0" opacity=".25" />
        <rect x="710" y="264" width="20" height="24" rx="7" fill="#ffd34f" />
        {at(650, 354, 1.05, BookPile)}
        {at(520, 352, 0.7, <Bush c="#2f8f86" />)}
      </>
    ),
  },
}

export const placeVars = (tab: Tab) =>
  ({ '--sky-top': places[tab].sky[0], '--sky-bottom': places[tab].sky[1], '--ground': places[tab].ground, '--ground-deep': places[tab].deep }) as React.CSSProperties

/** The picture across the top of a tab, with whatever stands in front of it (Pip and what he says). */
export function PlaceHero({ tab, children }: { tab: Tab; children: ReactNode }) {
  return (
    <section className={`place place-${tab}`}>
      <svg className="place-picture" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" aria-hidden>
        {places[tab].picture}
      </svg>
      <svg className="place-edge" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden>
        <path d="M0 22q150-26 300-6t300 4t300-6t300 6v20H0z" fill="var(--ground)" />
      </svg>
      <div className="place-front">{children}</div>
    </section>
  )
}

/** The hills behind lessons, stories, quizzes and games: a quiet sky, with ground for Pip and the buttons to stand on. */
export function Hills({ dusk = false }: { dusk?: boolean }) {
  return (
    <div className={`hills ${dusk ? 'hills-dusk' : ''}`} aria-hidden>
      <svg className="hills-cloud c1" viewBox="-110 -110 240 120">{at(0, 0, 1, <Cloud />)}</svg>
      <svg className="hills-cloud c2" viewBox="-110 -110 240 120">{at(0, 0, 1, <Cloud />)}</svg>
      <svg className="hills-ground" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMin slice">
        <path d="M-600 110q300-90 640-34t560-22t600-20t600 40v220H-600z" fill="var(--hill-far)" />
        <g className="hills-things">
        {at(268, 92, 0.55, YellowHouse)}
        {at(338, 92, 0.55, <Tree c="var(--leaf)" d="var(--leaf-deep)" />)}
        {at(860, 78, 0.7, <Tree c="var(--leaf)" d="var(--leaf-deep)" />)}
        {at(925, 74, 0.5, <Tree c="var(--leaf)" d="var(--leaf-deep)" />)}
        </g>
        <path d="M-600 160q340-60 700-22t560-10t560-14t580 30v160H-600z" fill="var(--hill-near)" />
        {[[70, 178, '#fff'], [330, 168, '#ffc93c'], [560, 178, '#fff'], [820, 170, '#ff8fb0'], [1130, 176, '#ffc93c']].map(([x, y, c]) => at(x as number, y as number, 0.8, <Flower c={c as string} />, `${x}`))}
      </svg>
    </div>
  )
}
