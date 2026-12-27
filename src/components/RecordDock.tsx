import { useEffect, useState } from 'react'
import { recordItems, type RecordItem } from '../data/recordingList'
import { onHeard, recentlyHeard, stopAudio } from '../lib/audio'
import { isOwnClip } from '../lib/recordings'
import { Recorder } from '../screens/Studio'
import { Icon } from './ui'

const byKey = new Map(recordItems.map((r) => [r.key, r]))
const label = (r: RecordItem) => (r.group === 'rimes' ? `-${r.name}` : r.group === 'sounds' ? `/${r.name}/` : r.name)

/**
 * Recording while you play. In teacher mode a microphone button sits on every lesson. It lists what was just heard on
 * this page, newest first; tap one and say it in your own voice, with the lesson still on the screen behind.
 */
export function RecordDock() {
  const [open, setOpen] = useState(false)
  const [item, setItem] = useState<RecordItem>()
  const [heard, setHeard] = useState(recentlyHeard)
  useEffect(() => onHeard(() => setHeard(recentlyHeard())), [])
  const items = heard.map((k) => byKey.get(k)).filter((r): r is RecordItem => Boolean(r))

  return (
    <>
      <button type="button" className="dock-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Record what you just heard">
        {Icon.mic}
      </button>
      {open && !item && (
        <div className="dock-panel" role="dialog" aria-label="Record what you just heard">
          <h2>Say it in your voice</h2>
          <p>{items.length ? 'Heard on this page, newest first. Tap one to record it.' : 'Play this page a little. Every sound it uses will be listed here.'}</p>
          <div className="dock-list">
            {items.map((r) => (
              <button key={r.key} type="button" className={`studio-chip ${isOwnClip(r.key) ? 'studio-chip-done' : ''}`} onClick={() => { stopAudio(); setItem(r) }}>
                {isOwnClip(r.key) && <span className="chip-check">{Icon.check}</span>}
                {label(r)}
              </button>
            ))}
          </div>
        </div>
      )}
      {item && (
        <div className="dock-recorder">
          <Recorder key={item.key} item={item} onClose={() => setItem(undefined)} onSaved={() => setItem(undefined)} />
        </div>
      )}
    </>
  )
}
