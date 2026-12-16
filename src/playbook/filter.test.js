import { describe, expect, it } from 'vitest'
import { filterPlays, sortPlays } from './filter.js'

const play = (slug, category, order, extra = {}) => ({
  slug,
  category,
  order,
  title: slug,
  summary: '',
  prompt: '',
  when: '',
  icon: 'sun',
  ...extra,
})

const PLAYS = [
  play('board-prep', 'calendar', 80, { title: 'Board prep', summary: 'The numbers to know' }),
  play('one-on-one-agenda', 'calendar', 70, { title: '1:1 agenda', summary: 'A running agenda' }),
  play('receipt-filing', 'finance', 20, { title: 'Receipt filing', prompt: 'Whenever a RECEIPT arrives, file it.' }),
  play('travel-day-weather', 'travel', 50, { title: 'Travel-day weather', prompt: 'Check the calendar and the weather.' }),
  play('conflict-check', 'calendar', 20, { title: 'Conflict check', prompt: 'Check my calendar for conflicts.' }),
]

const slugs = (plays) => plays.map((p) => p.slug)

describe('filterPlays', () => {
  it('returns all plays for an empty or whitespace-only query', () => {
    expect(filterPlays(PLAYS, { category: null, q: '' })).toEqual(PLAYS)
    expect(filterPlays(PLAYS, { category: null, q: '   ' })).toEqual(PLAYS)
  })

  it('matches title, summary and prompt, case-insensitively', () => {
    expect(slugs(filterPlays(PLAYS, { category: null, q: 'receipts' }))).toEqual([])
    expect(slugs(filterPlays(PLAYS, { category: null, q: 'receipt' }))).toEqual(['receipt-filing'])
    expect(slugs(filterPlays(PLAYS, { category: null, q: 'NUMBERS' }))).toEqual(['board-prep'])
    expect(slugs(filterPlays(PLAYS, { category: null, q: 'Board' }))).toEqual(['board-prep'])
  })

  it('matches helpful_when and tags', () => {
    const plays = [
      ...PLAYS,
      play('meeting-prep', 'calendar', 40, { title: 'Meeting prep', helpfulWhen: 'You go from meeting to meeting', tags: ['basics'] }),
    ]
    expect(slugs(filterPlays(plays, { category: null, q: 'go from meeting' }))).toEqual(['meeting-prep'])
    expect(slugs(filterPlays(plays, { category: null, q: 'basics' }))).toEqual(['meeting-prep'])
  })

  it('requires every word to match', () => {
    expect(slugs(filterPlays(PLAYS, { category: null, q: 'calendar weather' }))).toEqual(['travel-day-weather'])
    expect(slugs(filterPlays(PLAYS, { category: null, q: 'calendar' }))).toEqual(['travel-day-weather', 'conflict-check'])
  })

  it('trims and collapses spaces in the query', () => {
    expect(slugs(filterPlays(PLAYS, { category: null, q: '  board   prep ' }))).toEqual(['board-prep'])
  })

  it('matches punctuation literally', () => {
    expect(slugs(filterPlays(PLAYS, { category: null, q: '1:1' }))).toEqual(['one-on-one-agenda'])
    expect(slugs(filterPlays(PLAYS, { category: null, q: '(' }))).toEqual([])
  })

  it('filters by kind: built-in or copyable play', () => {
    const plays = [...PLAYS, play('inbox-triage', 'email', 5, { title: 'Inbox triage', builtIn: true })]
    expect(slugs(filterPlays(plays, { category: null, q: '', kind: 'built-in' }))).toEqual(['inbox-triage'])
    expect(slugs(filterPlays(plays, { category: null, q: '', kind: 'play' }))).toEqual(slugs(PLAYS))
    expect(filterPlays(plays, { category: null, q: '', kind: null })).toEqual(plays)
  })

  it('combines category and query', () => {
    expect(slugs(filterPlays(PLAYS, { category: 'calendar', q: 'calendar' }))).toEqual(['conflict-check'])
    expect(slugs(filterPlays(PLAYS, { category: 'calendar', q: '' }))).toEqual(['board-prep', 'one-on-one-agenda', 'conflict-check'])
  })
})

describe('sortPlays', () => {
  it('sorts by category order, then order, then title', () => {
    const tie = play('a-tie', 'calendar', 20, { title: 'A tie' })
    expect(slugs(sortPlays([...PLAYS, tie]))).toEqual([
      'a-tie',
      'conflict-check',
      'one-on-one-agenda',
      'board-prep',
      'travel-day-weather',
      'receipt-filing',
    ])
  })

  it('does not change its input', () => {
    const input = [...PLAYS]
    sortPlays(input)
    expect(input).toEqual(PLAYS)
  })
})
