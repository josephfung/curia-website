import { afterEach, describe, expect, it } from 'vitest'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { canUseCachedPlays, checkPlays, fetchPlays, iconModuleSource, kebabToPascal } from './fetch-plays.mjs'

const play = (title, icon = 'sun') => `---
title: ${title}
category: briefings
when: Daily
icon: ${icon}
order: 10
summary: A summary
---
The prompt for ${title}.
`

const dirs = []
function tempDir(files = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'plays-test-'))
  dirs.push(dir)
  for (const [name, content] of Object.entries(files)) writeFileSync(join(dir, name), content)
  return dir
}
afterEach(() => {
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true })
})

describe('fetchPlays', () => {
  it('copies plays from a local folder and skips README.md', async () => {
    const src = tempDir({ 'a.md': play('A'), 'b.md': play('B'), 'README.md': '# Plays', 'notes.txt': 'x' })
    const dest = tempDir()
    const result = await fetchPlays({ dest, localDir: src, repoUrl: 'unused', ref: 'main' })
    expect(result).toEqual({ count: 2, source: 'local' })
    expect(readdirSync(dest).sort()).toEqual(['a.md', 'b.md'])
  })

  it('removes stale files from dest before copying', async () => {
    const src = tempDir({ 'a.md': play('A') })
    const dest = tempDir({ 'old.md': play('Old') })
    await fetchPlays({ dest, localDir: src, repoUrl: 'unused', ref: 'main' })
    expect(readdirSync(dest)).toEqual(['a.md'])
  })

  it('throws when the source has no plays', async () => {
    const src = tempDir({ 'README.md': '# Plays' })
    const dest = tempDir()
    await expect(fetchPlays({ dest, localDir: src, repoUrl: 'unused', ref: 'main' })).rejects.toThrow(/no plays/i)
  })

  it('says so plainly when the plays folder does not exist', async () => {
    const missing = join(tempDir(), 'plays')
    await expect(fetchPlays({ dest: tempDir(), localDir: missing, repoUrl: 'unused', ref: 'main' })).rejects.toThrow(
      `Playbook: no plays folder at ${missing}`,
    )
  })

  it('uses a sparse clone when no local folder is given', async () => {
    const calls = []
    const git = (args) => {
      calls.push(args)
      if (args.includes('sparse-checkout')) {
        const clone = args[args.indexOf('-C') + 1]
        mkdirSync(join(clone, 'plays'), { recursive: true })
        writeFileSync(join(clone, 'plays', 'a.md'), play('A'))
      }
    }
    const dest = tempDir()
    const result = await fetchPlays({ dest, repoUrl: 'https://github.com/josephfung/curia', ref: 'main', git })
    expect(result).toEqual({ count: 1, source: 'git' })
    expect(calls[0].slice(0, 7)).toEqual(['clone', '--depth', '1', '--filter=blob:none', '--sparse', '--branch', 'main'])
    expect(calls[0][7]).toBe('https://github.com/josephfung/curia')
    expect(calls[1].slice(2)).toEqual(['sparse-checkout', 'set', 'plays'])
    expect(existsSync(calls[0][8])).toBe(false) // temporary clone is cleaned up
  })

  it('cleans up and rethrows when git fails', async () => {
    let clone
    const git = (args) => {
      clone = args[8]
      throw new Error('network down')
    }
    await expect(fetchPlays({ dest: tempDir(), repoUrl: 'x', ref: 'main', git })).rejects.toThrow('network down')
    expect(existsSync(clone)).toBe(false)
  })
})

describe('checkPlays', () => {
  it('returns parsed plays when everything is valid', () => {
    const dir = tempDir({ 'a.md': play('A'), 'b.md': play('B') })
    const { plays, problems } = checkPlays(dir, () => true)
    expect(problems).toEqual([])
    expect(plays.map((p) => p.slug)).toEqual(['a', 'b'])
  })

  it('reports problems with file names', () => {
    const dir = tempDir({ 'a.md': play('A', 'not-an-icon'), 'Bad_Name.md': play('B'), 'c.md': 'no front matter' })
    const { problems } = checkPlays(dir, (name) => name !== 'not-an-icon')
    expect(problems).toEqual([
      'Bad_Name.md: file name must be lowercase-kebab (a-z, 0-9, -)',
      'a.md: icon "not-an-icon" is not a Lucide icon',
      'c.md: no front matter',
    ])
  })

  it('reports an empty folder as a problem', () => {
    expect(checkPlays(tempDir({ 'README.md': '# Plays' }), () => true).problems).toEqual(['Playbook: no plays found'])
  })

  it('reports duplicate titles', () => {
    const dir = tempDir({ 'a.md': play('Same'), 'b.md': play('Same') })
    expect(checkPlays(dir, () => true).problems).toEqual(['b.md: title "Same" is also used by a.md'])
  })
})

describe('canUseCachedPlays', () => {
  it('lets the dev server fall back to earlier plays when the clone fails', () => {
    expect(canUseCachedPlays({ command: 'serve', localDir: undefined, cached: true })).toBe(true)
  })

  it('never falls back for a production build', () => {
    expect(canUseCachedPlays({ command: 'build', localDir: undefined, cached: true })).toBe(false)
  })

  it('never falls back when a local folder was named, so a mistyped path is not hidden', () => {
    expect(canUseCachedPlays({ command: 'serve', localDir: '/typo/plays', cached: true })).toBe(false)
  })

  it('cannot fall back with nothing cached', () => {
    expect(canUseCachedPlays({ command: 'serve', localDir: undefined, cached: false })).toBe(false)
  })
})

describe('icon module', () => {
  it('converts kebab names to Lucide component names', () => {
    expect(kebabToPascal('heart-pulse')).toBe('HeartPulse')
    expect(kebabToPascal('clock-3')).toBe('Clock3')
    expect(kebabToPascal('sun')).toBe('Sun')
  })

  it('builds a sorted, de-duplicated icon module', () => {
    expect(iconModuleSource(['plane', 'sun', 'plane', 'heart-pulse'])).toBe(
      "import { HeartPulse, Plane, Sun } from 'lucide-react'\n\n" +
        "export const ICONS = {\n  'heart-pulse': HeartPulse,\n  'plane': Plane,\n  'sun': Sun,\n}\n",
    )
  })
})
