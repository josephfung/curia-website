import { parsePlay } from './parsePlay.js'
import { sortPlays } from './filter.js'

// Play files are copied into ./plays/ at build time by scripts/vite-plugin-plays.mjs, which
// validates them and fails the build if there are none. Vite doesn't run this module during
// the build, so the check has to live in the plugin, not here.
const files = import.meta.glob('./plays/*.md', { query: '?raw', import: 'default', eager: true })

export const PLAYS = sortPlays(
  Object.entries(files).map(([path, raw]) => parsePlay(path.slice('./plays/'.length, -'.md'.length), raw)),
)

export const PLAYS_BY_SLUG = new Map(PLAYS.map((p) => [p.slug, p]))
