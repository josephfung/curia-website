// Fetches the Playbook's play files from the curia repo and checks them, for the build.
// The plays live in curia (plays/*.md) so Curia itself can use them; the website copies them
// in at build time. See docs/superpowers/specs/2026-12-04-playbook-design.md.

import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { parsePlay, validatePlay } from '../src/playbook/parsePlay.js'
import { CATEGORY_IDS } from '../src/playbook/categories.js'

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/

const isPlayFile = (name) => name.endsWith('.md') && name !== 'README.md'

const defaultGit = (args) => {
  execFileSync('git', args, { stdio: ['ignore', 'ignore', 'pipe'] })
}

function copyPlays(from, dest) {
  if (!existsSync(from)) throw new Error(`Playbook: no plays folder at ${from}`)
  rmSync(dest, { recursive: true, force: true })
  mkdirSync(dest, { recursive: true })
  const files = readdirSync(from).filter(isPlayFile)
  for (const file of files) copyFileSync(join(from, file), join(dest, file))
  if (files.length === 0) throw new Error(`Playbook: no plays found in ${from}`)
  return files.length
}

// Copies plays into `dest`, replacing whatever was there. With `localDir`, copies from that
// folder (for previewing local edits); otherwise sparse-clones `repoUrl` at `ref`, which needs
// no credentials and avoids the GitHub API's rate limit. Throws if no plays were found.
export async function fetchPlays({ dest, localDir, repoUrl, ref, git = defaultGit }) {
  if (localDir) return { count: copyPlays(localDir, dest), source: 'local' }

  const clone = mkdtempSync(join(tmpdir(), 'curia-plays-'))
  try {
    git(['clone', '--depth', '1', '--filter=blob:none', '--sparse', '--branch', ref, repoUrl, clone])
    git(['-C', clone, 'sparse-checkout', 'set', 'plays'])
    return { count: copyPlays(join(clone, 'plays'), dest), source: 'git' }
  } finally {
    rmSync(clone, { recursive: true, force: true })
  }
}

// Parses and validates every play in `dir`. Returns all problems at once, so one build run
// reports everything that needs fixing.
export function checkPlays(dir, iconExists) {
  const plays = []
  const problems = []
  const titles = new Map()

  for (const file of readdirSync(dir).filter(isPlayFile).sort()) {
    const slug = file.slice(0, -'.md'.length)
    if (!KEBAB.test(slug)) {
      problems.push(`${file}: file name must be lowercase-kebab (a-z, 0-9, -)`)
      continue
    }
    let play
    try {
      play = parsePlay(slug, readFileSync(join(dir, file), 'utf8'))
    } catch (err) {
      problems.push(err.message)
      continue
    }
    problems.push(...validatePlay(play, { categoryIds: CATEGORY_IDS, iconExists }))
    if (titles.has(play.title)) problems.push(`${file}: title "${play.title}" is also used by ${titles.get(play.title)}`)
    else titles.set(play.title, file)
    plays.push(play)
  }
  if (plays.length === 0 && problems.length === 0) problems.push('Playbook: no plays found')
  return { plays, problems }
}

// Whether the dev server may carry on with plays fetched by an earlier run after a fetch
// fails. Never in a production build, and never when CURIA_PLAYS_DIR names a folder: falling
// back there would show the old plays to someone who thinks they're previewing their edits.
export function canUseCachedPlays({ command, localDir, cached }) {
  return command === 'serve' && !localDir && cached
}

export function kebabToPascal(name) {
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

// ESM source that imports only the Lucide icons the Playbook uses, so the bundle doesn't
// carry the whole icon set.
export function iconModuleSource(names) {
  const unique = [...new Set(names)].sort()
  const components = unique.map(kebabToPascal)
  const entries = unique.map((name, i) => `  '${name}': ${components[i]},`).join('\n')
  return `import { ${[...new Set(components)].join(', ')} } from 'lucide-react'\n\nexport const ICONS = {\n${entries}\n}\n`
}
