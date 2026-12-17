import { describe, expect, it } from 'vitest'
import { parsePlay, validatePlay } from './parsePlay.js'
import { CATEGORIES, CATEGORY_IDS } from './categories.js'

const RAW = `---
title: Morning briefing
category: briefings
when: Weekdays 8am
icon: sunrise
order: 10
summary: The day at a glance
---

Every weekday at 8am, send me one short email.

`

const ctx = { categoryIds: CATEGORY_IDS, iconExists: () => true }

describe('parsePlay', () => {
  it('parses front matter and trims the prompt', () => {
    expect(parsePlay('morning-briefing', RAW)).toEqual({
      slug: 'morning-briefing',
      title: 'Morning briefing',
      category: 'briefings',
      when: 'Weekdays 8am',
      icon: 'sunrise',
      order: 10,
      summary: 'The day at a glance',
      tags: [],
      builtIn: false,
      prompt: 'Every weekday at 8am, send me one short email.',
    })
  })

  it('reads helpful_when and comma-separated tags, accepting any tag', () => {
    const raw = RAW.replace('order: 10', 'order: 10\nhelpful_when: You start the day piecing it together\ntags: basics,  voice , a-new-one\nneeds: calendar\nadapt: Keep the time')
    const play = parsePlay('x', raw)
    expect(play.helpfulWhen).toBe('You start the day piecing it together')
    expect(play.tags).toEqual(['basics', 'voice', 'a-new-one'])
    expect(validatePlay(play, ctx)).toEqual([])
  })

  it('handles CRLF line endings', () => {
    expect(parsePlay('morning-briefing', RAW.replace(/\n/g, '\r\n'))).toEqual(parsePlay('morning-briefing', RAW))
  })

  it('keeps everything after the first colon-space in a value', () => {
    const play = parsePlay('x', RAW.replace('summary: The day at a glance', 'summary: Time: 8am sharp'))
    expect(play.summary).toBe('Time: 8am sharp')
  })

  it('strips matching surrounding quotes', () => {
    expect(parsePlay('x', RAW.replace('title: Morning briefing', 'title: "1:1 agenda"')).title).toBe('1:1 agenda')
    expect(parsePlay('x', RAW.replace('title: Morning briefing', "title: 'Quoted'")).title).toBe('Quoted')
  })

  it('keeps a later --- line inside the prompt', () => {
    const raw = RAW.replace('send me one short email.', 'send me one short email.\n\n---\n\nThen stop.')
    expect(parsePlay('x', raw).prompt).toBe('Every weekday at 8am, send me one short email.\n\n---\n\nThen stop.')
  })

  it('reads built_in as a boolean, false when absent', () => {
    expect(parsePlay('x', RAW).builtIn).toBe(false)
    expect(parsePlay('x', RAW.replace('order: 10', 'order: 10\nbuilt_in: true')).builtIn).toBe(true)
  })

  it('throws when there is no front matter', () => {
    expect(() => parsePlay('x', 'Just a prompt.')).toThrow('x.md: no front matter')
  })
})

describe('validatePlay', () => {
  const valid = parsePlay('morning-briefing', RAW)

  it('returns no problems for a valid play', () => {
    expect(validatePlay(valid, ctx)).toEqual([])
  })

  it('reports a missing field', () => {
    expect(validatePlay({ ...valid, summary: undefined }, ctx)).toEqual(['morning-briefing.md: summary is missing'])
  })

  it('reports an empty prompt', () => {
    expect(validatePlay({ ...valid, prompt: '' }, ctx)).toEqual(['morning-briefing.md: prompt is missing'])
  })

  it('reports an unknown category', () => {
    expect(validatePlay({ ...valid, category: 'sports' }, ctx)).toEqual([
      'morning-briefing.md: category "sports" is not one of briefings, email, calendar, people, travel, projects, finance, research, health',
    ])
  })

  it('reports an unknown icon', () => {
    expect(validatePlay(valid, { ...ctx, iconExists: () => false })).toEqual([
      'morning-briefing.md: icon "sunrise" is not a Lucide icon',
    ])
  })

  it('reports an icon that is not kebab-case before looking it up', () => {
    const lookups = []
    const problems = validatePlay({ ...valid, icon: "x' + y" }, { ...ctx, iconExists: (n) => lookups.push(n) })
    expect(problems).toEqual([`morning-briefing.md: icon "x' + y" must be lowercase-kebab (a-z, 0-9, -)`])
    expect(lookups).toEqual([])
  })

  it('reports a built_in value other than true', () => {
    const play = parsePlay('morning-briefing', RAW.replace('order: 10', 'order: 10\nbuilt_in: yes'))
    expect(validatePlay(play, ctx)).toEqual(['morning-briefing.md: built_in must be true when present'])
  })

  it('reports a non-integer order', () => {
    expect(validatePlay({ ...valid, order: Number.NaN }, ctx)).toEqual(['morning-briefing.md: order must be an integer'])
    expect(validatePlay({ ...valid, order: 1.5 }, ctx)).toEqual(['morning-briefing.md: order must be an integer'])
  })
})

describe('CATEGORIES', () => {
  it('has the nine categories in display order', () => {
    expect(CATEGORY_IDS).toEqual(['briefings', 'email', 'calendar', 'people', 'travel', 'projects', 'finance', 'research', 'health'])
  })

  it('has unique labels and colours, and an icon for each', () => {
    expect(new Set(CATEGORIES.map((c) => c.label)).size).toBe(9)
    expect(new Set(CATEGORIES.map((c) => c.color)).size).toBe(9)
    for (const c of CATEGORIES) {
      expect(c.icon).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
      expect(c.color).toMatch(/^#[0-9a-f]{6}$/i)
    }
  })
})
