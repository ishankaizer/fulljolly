import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { games, type Game } from '../data/games'
import { go } from '../lib/router'
import { loadProgress } from '../lib/settings'
import { Stars } from '../components/ui'
import { Pic } from '../components/Pic'
import { TabShell } from '../components/TabShell'

/** Games tab, at the fair: free-play games first, then practice games that never run out. */
export function GamesTab() {
  const surprise = useMemo(() => games[Math.floor(Math.random() * games.length)], [])
  return (
    <TabShell
      tab="games"
      title="Games"
      line="Welcome to the fair! What shall we play?"
      hello="tab-games"
      action={{ face: 'Surprise', label: 'Pick a game for me', onClick: () => go(`/${surprise.route}`) }}
    >
      <main>
        <GameGrid title="At the fair" group="play" />
        <GameGrid title="Word games" group="practice" />
      </main>
    </TabShell>
  )
}

function GameGrid({ title, group }: { title: string; group: Game['group'] }) {
  const progress = loadProgress()
  return (
    <section className="block">
      <h2 className="block-title">{title}</h2>
      <div className={`game-grid game-grid-${group}`}>
        {games
          .filter((g) => g.group === group)
          .map((g, i) => (
            <motion.button
              key={g.id}
              type="button"
              className="game-card"
              style={{ ['--accent' as string]: g.color }}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.04 + i * 0.05, type: 'spring', stiffness: 260, damping: 16 }}
              whileTap={{ scale: 0.94, y: 5 }}
              onClick={() => go(`/${g.route}`)}
            >
              <span className="game-card-pic">
                <Pic e={g.pics[0]} size="100%" />
              </span>
              <span className="game-card-name">{g.label}</span>
              <Stars count={progress[g.id] ?? 0} size={18} />
            </motion.button>
          ))}
      </div>
    </section>
  )
}
