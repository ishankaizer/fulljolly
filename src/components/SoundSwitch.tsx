import { useState } from 'react'
import { refreshMusic } from '../lib/music'
import { loadSettings, saveSettings } from '../lib/settings'
import { sfx } from '../lib/sfx'
import { Icon } from './ui'

/** Music on or off, within a child's reach. The voice is never switched off here. */
export function SoundSwitch() {
  const [on, setOn] = useState(loadSettings().music)
  return (
    <button
      type="button"
      className="music-btn"
      aria-pressed={on}
      aria-label={on ? 'Turn the music off' : 'Turn the music on'}
      onClick={() => {
        saveSettings({ ...loadSettings(), music: !on })
        setOn(!on)
        refreshMusic()
        sfx.tap()
      }}
    >
      {on ? Icon.music : Icon.musicOff}
    </button>
  )
}
