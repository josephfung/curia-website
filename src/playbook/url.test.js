import { describe, expect, it } from 'vitest'
import { playbookHref, readPlaybookUrl } from './url.js'

const SLUGS = new Set(['morning-briefing', 'meeting-prep'])

describe('readPlaybookUrl', () => {
  it('reads slug, category and q', () => {
    expect(readPlaybookUrl('/playbook/meeting-prep', '?category=calendar&q=prep%20notes', SLUGS)).toEqual({
      slug: 'meeting-prep',
      category: 'calendar',
      q: 'prep notes',
      kind: null,
    })
  })

  it('reads the bare list', () => {
    expect(readPlaybookUrl('/playbook', '', SLUGS)).toEqual({ slug: null, category: null, q: '', kind: null })
  })

  it('accepts a trailing slash', () => {
    expect(readPlaybookUrl('/playbook/morning-briefing/', '', SLUGS).slug).toBe('morning-briefing')
    expect(readPlaybookUrl('/playbook/', '', SLUGS).slug).toBe(null)
  })

  it('ignores an unknown slug', () => {
    expect(readPlaybookUrl('/playbook/old-slug', '', SLUGS).slug).toBe(null)
  })

  it('ignores a malformed escape in the path instead of throwing', () => {
    expect(readPlaybookUrl('/playbook/%E0%A4%A', '', SLUGS).slug).toBe(null)
  })

  it('ignores an unknown category', () => {
    expect(readPlaybookUrl('/playbook', '?category=nope', SLUGS).category).toBe(null)
  })

  it('reads kind, ignoring unknown values', () => {
    expect(readPlaybookUrl('/playbook', '?kind=built-in', SLUGS).kind).toBe('built-in')
    expect(readPlaybookUrl('/playbook', '?kind=play', SLUGS).kind).toBe('play')
    expect(readPlaybookUrl('/playbook', '?kind=other', SLUGS).kind).toBe(null)
  })
})

describe('playbookHref', () => {
  it('omits empty params', () => {
    expect(playbookHref({})).toBe('/playbook')
    expect(playbookHref({ slug: null, category: null, q: '  ' })).toBe('/playbook')
  })

  it('builds slug, category and q', () => {
    expect(playbookHref({ slug: 'morning-briefing', category: 'email', q: 'reply' })).toBe(
      '/playbook/morning-briefing?category=email&q=reply',
    )
  })

  it('round-trips through readPlaybookUrl', () => {
    const state = { slug: 'meeting-prep', category: 'calendar', q: '1:1 & prep', kind: 'built-in' }
    const url = new URL(playbookHref(state), 'https://meetcuria.com')
    expect(readPlaybookUrl(url.pathname, url.search, SLUGS)).toEqual(state)
  })
})
