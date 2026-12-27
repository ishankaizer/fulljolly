// Practice games anyone can play at any time. The first group are free play, each with its own screen
// (src/games/). The second are the lesson activities on their own, for eight random rounds.
export interface Game {
  id: string
  color: string
  /** Pictures on its card. */
  pics: string[]
  label: string
  /** Where it opens, without the leading slash. */
  route: string
  group: 'play' | 'practice'
}

export const SWAP_ID = 'swap'

const play = (id: string, label: string, color: string, ...pics: string[]): Game => ({ id: `play-${id}`, label, color, pics, route: `play/${id}`, group: 'play' })
const practice = (id: string, label: string, color: string, ...pics: string[]): Game => ({ id, label, color, pics, route: `lesson/${id}`, group: 'practice' })

export const games: Game[] = [
  play('balloons', 'Balloon pop', '#ff6b5e', '🎈'),
  play('frog', 'Feed the frog', '#2fb86a', '🐸'),
  play('pairs', 'Find the pairs', '#7c5cff', '🃏'),
  play('stones', 'Stepping stones', '#17b3a3', '🪨'),
  play('baskets', 'Sound baskets', '#e85d8f', '🧺'),
  play('paint', 'Paint', '#2e8bff', '🎨'),
  practice(SWAP_ID, 'Swap the middle sound', '#e85d8f', '🔄'),
  practice('game-match', 'Match the picture', '#2e8bff', '🖼️'),
  practice('game-build', 'Build the word', '#2fb86a', '🧱'),
  practice('game-blend', 'Slide and blend', '#7c5cff', '🛝'),
  practice('game-letters', 'Which sound?', '#f29a12', '🔔'),
  practice('game-tiles', 'Build it from sounds', '#e85d8f', '🧩'),
  practice('game-pickword', 'Which word did you hear?', '#7c5cff', '👂'),
  practice('game-sentence', 'Build the sentence', '#17b3a3', '📝'),
]

export const findGame = (id: string) => games.find((g) => g.id === id)
export const isGameId = (id: string) => games.some((g) => g.id === id && g.group === 'practice')
