import { motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { prompt } from '../lib/audio'
import { wantMusic } from '../lib/music'
import { go } from '../lib/router'
import { currentProfile, getProfiles, loadSettings, switchProfile } from '../lib/settings'
import { stickerBook, starTotal } from '../lib/rewards'
import { clearReturnTo, isTeacher } from '../lib/teacher'
import { useVoice } from '../lib/useVoice'
import { PinPad } from './PinPad'
import { Pic } from './Pic'
import { Pip } from './Pip'
import { SoundSwitch } from './SoundSwitch'
import { Icon } from './ui'
import { PlaceHero, placeVars } from './World'

export type Tab = 'abc' | 'sounds' | 'words' | 'games' | 'books'

const tabs: { id: Tab; label: string; icon: ReactNode; path: string; color: string }[] = [
  { id: 'abc', label: 'A to Z', icon: Icon.tabAbc, path: '/', color: '#ff6b5e' },
  { id: 'sounds', label: 'Sounds', icon: Icon.tabSounds, path: '/sounds', color: '#17b3a3' },
  { id: 'words', label: 'Words', icon: Icon.tabWords, path: '/words', color: '#7c5cff' },
  { id: 'games', label: 'Games', icon: Icon.tabGames, path: '/games', color: '#f29a12' },
  { id: 'books', label: 'Stories', icon: Icon.tabBooks, path: '/books', color: '#2e8bff' },
]

export interface HeroAction {
  /** What the big yellow button shows: the next letter, sound or word. */
  face: ReactNode
  label: string
  onClick: () => void
}

/** A main screen: the logos, stars and stickers on top, the place it happens in with Pip talking, and the tab bar. */
export function TabShell({
  tab,
  title,
  line,
  hello,
  action,
  children,
}: {
  tab: Tab
  title: string
  /** What Pip says, written in his speech bubble. */
  line: string
  /** Which recorded line plays when Pip is tapped. */
  hello: string
  action?: HeroAction
  children: ReactNode
}) {
  const [rev, setRev] = useState(0)
  const [picking, setPicking] = useState(false)
  const [gate, setGate] = useState(false)
  const { talking, say } = useVoice()
  const profiles = getProfiles()
  const me = currentProfile()

  useEffect(() => {
    clearReturnTo()
    if (loadSettings().music) wantMusic(true)
    return () => wantMusic(false)
  }, [])

  return (
    <div className={`screen tab-screen tab-screen-${tab}`} style={placeVars(tab)}>
      <PlaceHero tab={tab}>
        <header className="home-top">
          <div className="brand">
            <img className="brand-school" src="/brand/school.png" alt="Yellow House Foundation School" />
            <img className="brand-circle" src="/brand/learning-circle.png" alt="" />
            <h1 className="visually-hidden">Learning Circle: {title}</h1>
          </div>
          <div className="home-top-right">
            <SoundSwitch />
            <button type="button" className="star-count" onClick={() => go('/stickers')} aria-label={`${starTotal()} stars, ${stickerBook().owned} stickers. Open the sticker book`}>
              {Icon.star}
              {starTotal()}
              <span className="star-count-book">{Icon.sticker}</span>
            </button>
            <button type="button" className="avatar-btn" onClick={() => profiles.length > 1 && setPicking(true)} aria-label={`Playing as ${me.name}`}>
              <Pic e={me.avatar} size={34} />
            </button>
            <button type="button" className="grown-ups-door" onClick={() => (isTeacher() ? go('/teacher') : setGate(true))} aria-label="Teacher">
              {Icon.lock}
            </button>
          </div>
        </header>
        <div className="place-pip" key={rev}>
          <motion.button
            type="button"
            className="pip-button"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 13 }}
            whileTap={{ scale: 1.12, rotate: -6 }}
            onClick={() => say(prompt(hello))}
            aria-label="Talk to Pip"
          >
            <Pip mood={talking ? 'talk' : 'idle'} size={118} />
          </motion.button>
          <motion.div
            className="bubble"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.18, type: 'spring', stiffness: 260, damping: 17 }}
          >
            <p>{line}</p>
            {action && (
              <motion.button type="button" className="go-btn" whileTap={{ scale: 0.93, y: 3 }} onClick={action.onClick} aria-label={action.label}>
                <span className="go-btn-face">{action.face}</span>
                {Icon.play}
              </motion.button>
            )}
          </motion.div>
        </div>
      </PlaceHero>

      {/* Remount the page when the child changes so every star count is re-read. */}
      <div key={`body-${rev}`} className="tab-body">
        {children}
      </div>

      <nav className="tab-bar" aria-label="Main">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tab ${t.id === tab ? 'tab-active' : ''}`}
            style={{ ['--accent' as string]: t.color }}
            onClick={() => go(t.path)}
            aria-label={t.label}
            aria-current={t.id === tab ? 'page' : undefined}
          >
            <span className="tab-icon">{t.icon}</span>
            <span className="tab-label">{t.label}</span>
          </button>
        ))}
      </nav>

      {picking && (
        <div className="gate-backdrop" role="dialog" aria-label="Who is playing?" onClick={() => setPicking(false)}>
          <div className="gate" onClick={(e) => e.stopPropagation()}>
            <h2>Who is playing?</h2>
            <div className="picker">
              {profiles.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`picker-item ${p.id === me.id ? 'picker-current' : ''}`}
                  onClick={() => {
                    switchProfile(p.id)
                    setPicking(false)
                    setRev((n) => n + 1)
                  }}
                  aria-label={p.name}
                >
                  <span className="picker-avatar">
                    <Pic e={p.avatar} size={64} />
                  </span>
                  <span className="picker-name">{p.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {gate && <PinPad onPass={() => { setGate(false); go('/teacher') }} onCancel={() => setGate(false)} />}
    </div>
  )
}
