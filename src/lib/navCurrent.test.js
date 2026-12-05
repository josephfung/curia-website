import { describe, expect, it } from 'vitest'
import { isCurrentSection } from './navCurrent.js'

describe('isCurrentSection', () => {
  it('matches the section page itself', () => {
    expect(isCurrentSection('/capabilities', '/capabilities')).toBe(true)
  })

  it('ignores a trailing slash', () => {
    expect(isCurrentSection('/governance/', '/governance')).toBe(true)
  })

  it('matches pages inside the section, such as an open play', () => {
    expect(isCurrentSection('/playbook/morning-briefing', '/playbook')).toBe(true)
  })

  it('does not match other sections or lookalike paths', () => {
    expect(isCurrentSection('/playbook', '/capabilities')).toBe(false)
    expect(isCurrentSection('/playbooks', '/playbook')).toBe(false)
    expect(isCurrentSection('/', '/playbook')).toBe(false)
  })
})
