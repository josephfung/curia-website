// Vite plugin: before every build (and when the dev server starts), fetch the Playbook's plays
// from curia `main`, check them, and write the Lucide icon map the page imports.
//
// It's a plugin rather than an npm "prebuild" script so it runs however Vite is invoked:
// the Cloudflare Pages build command isn't visible from this repo, and if it calls
// `vite build` directly an npm pre-hook would never run.
//
// Set CURIA_PLAYS_DIR to a local curia checkout's plays/ folder to preview edits.

import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import * as lucide from 'lucide-react'
import { CATEGORIES } from '../src/playbook/categories.js'
import { canUseCachedPlays, checkPlays, fetchPlays, iconModuleSource, kebabToPascal } from './fetch-plays.mjs'

const REPO_URL = 'https://github.com/josephfung/curia'
const REF = 'main'

// `lucide.icons` holds only real icons; the module itself also exports helpers like Icon.
const iconExists = (name) => Object.hasOwn(lucide.icons, kebabToPascal(name))

export function playsPlugin({ root = process.cwd() } = {}) {
  let command = 'build'
  return {
    name: 'curia-plays',
    configResolved(config) {
      command = config.command
      root = config.root
    },
    async buildStart() {
      // Vitest runs the same config; unit tests don't need the plays, so don't clone for them.
      if (process.env.VITEST) return

      const dest = join(root, 'src/playbook/plays')
      const localDir = process.env.CURIA_PLAYS_DIR
      try {
        const { count, source } = await fetchPlays({ dest, localDir, repoUrl: REPO_URL, ref: REF })
        this.info?.(`Playbook: ${count} plays from ${source === 'local' ? localDir : `${REPO_URL}@${REF}`}`)
      } catch (err) {
        const cached = existsSync(dest) && readdirSync(dest).some((f) => f.endsWith('.md'))
        if (canUseCachedPlays({ command, localDir, cached })) {
          this.warn(`Playbook: couldn't fetch plays (${err.message}); using the copies from an earlier run`)
        } else {
          this.error(`Playbook: couldn't fetch plays: ${err.message}`)
        }
      }

      const { plays, problems } = checkPlays(dest, iconExists)
      for (const c of CATEGORIES) {
        if (!iconExists(c.icon)) problems.push(`categories.js: icon "${c.icon}" for ${c.id} is not a Lucide icon`)
      }
      if (problems.length > 0) this.error(`Playbook: invalid plays\n  ${problems.join('\n  ')}`)

      const generated = join(root, 'src/playbook/generated')
      mkdirSync(generated, { recursive: true })
      writeFileSync(
        join(generated, 'icons.js'),
        iconModuleSource([...plays.map((p) => p.icon), ...CATEGORIES.map((c) => c.icon)]),
      )
    },
  }
}
