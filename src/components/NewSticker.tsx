import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { sfx } from '../lib/sfx'
import { go } from '../lib/router'
import { Pic } from './Pic'

/** The sticker just won, peeling onto the page. Tapping it opens the sticker book. */
export function NewSticker({ pic }: { pic: string }) {
  useEffect(() => {
    const t = window.setTimeout(sfx.sparkle, 900)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <motion.button
      type="button"
      className="new-sticker"
      initial={{ scale: 2.4, opacity: 0, rotate: -28 }}
      animate={{ scale: 1, opacity: 1, rotate: -5 }}
      transition={{ delay: 0.8, type: 'spring', stiffness: 260, damping: 15 }}
      whileTap={{ scale: 0.94 }}
      onClick={() => go('/stickers')}
      aria-label="A new sticker. Open the sticker book"
    >
      <span className="sticker-cut">
        <Pic e={pic} size="100%" />
      </span>
      <span>New sticker!</span>
    </motion.button>
  )
}
