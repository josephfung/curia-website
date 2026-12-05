import { parsePlay } from './parsePlay.js'
import { sortPlays } from './filter.js'

// Play files are copied into ./plays/ at build time by scripts/vite-plugin-plays.mjs, which
// has already validated them. This guard is a second line of defence: a build must never
// ship an empty Playbook.
const files = import.meta.glob('./plays/*.md', { query: '?raw', import: 'default', eager: true })

export const PLAYS = sortPlays(
  Object.entries(files).map(([path, raw]) => parsePlay(path.slice('./plays/'.length, -'.md'.length), raw)),
)

if (PLAYS.length === 0) throw new Error('Playbook: no plays found')

export const PLAYS_BY_SLUG = new Map(PLAYS.map((p) => [p.slug, p]))
