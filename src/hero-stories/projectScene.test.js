import { describe, expect, it } from 'vitest'
import { projectStory } from './projectScene.js'
import { introductions, interruption, meeting } from './stories/index.js'

describe('story projection', () => {
  it('keeps Joseph out of the email thread and shows Maya’s invite separately', () => {
    const view = projectStory(meeting, meeting.beats.length - 1)
    expect(view.thread.messages.map((message) => message.from)).toEqual(['Alex', 'Curia', 'Maya'])
    expect(view.thread.expanded).toBe(true)
    expect(view.invite).toMatchObject({
      title: 'Joseph / Alex',
      when: 'Today, 2:30–3:00',
      organizer: 'Maya',
    })
    expect(view.thread.messages[1].body).toBe(meeting.beats[1].message.body)
  })

  it('opens on the email thread, with the subject and Alex’s note', () => {
    const view = projectStory(meeting, 0)
    expect(view.thread.subject).toBe('Intro: Joseph and Alex')
    expect(view.thread.messages.map((message) => message.from)).toEqual(['Alex'])
    expect(view.thread.fromLine).toBe('Alex')
    expect(view.invite).toBeNull()
    expect(view.quietRows).toBeUndefined()
  })

  it('lets Curia reply before the thread lists Maya', () => {
    const view = projectStory(meeting, 1)
    expect(view.thread.fromLine).toBe('Alex and Curia')
    expect(view.thread.snippet).toBe(meeting.beats[1].message.body)
  })

  it('shows Joseph sending the email and Curia acknowledging the calendar request', () => {
    const view = projectStory(interruption, interruption.beats.length - 1)
    expect(view.contact).toBe('Curia')
    expect(view.messages.map((message) => message.from)).toEqual(['Curia', 'Joseph', 'Joseph', 'Curia'])
    expect(view.messages[0].body).toBe('I know you’re in a meeting. Janelle emailed and needs a decision on today’s QBR before 2. I’ve drafted a reply.')
    expect(view.messages[2].body).toBe('Sent. Good catch. Pls let the SLT know about the new time')
    expect(view.typing).toBeNull()
    expect(view.messages[2].side).toBe('out')
    expect(view.messages[3].body).toBe('Got it, boss.')
    expect(view.messages[3].side).toBe('in')
  })

  it('shows who is typing in the Signal thread, then replaces the dots with the message', () => {
    const typing = projectStory(interruption, 0)
    expect(typing.messages).toEqual([])
    expect(typing.typing).toMatchObject({ from: 'Curia', side: 'in' })

    const sent = projectStory(interruption, interruption.beats.findIndex((beat) => beat.id === 'sent'))
    expect(sent.typing).toBeNull()
    expect(sent.messages.at(-1).body).toBe('Sent. Good catch. Pls let the SLT know about the new time')
  })

  it('keeps both introductions in Draft until Joseph approves, then marks both Sent', () => {
    const waiting = projectStory(introductions, 2)
    expect(waiting.drafts.map((draft) => draft.status)).toEqual(['Draft', 'Draft'])
    expect(waiting.messages.map((message) => message.from)).toEqual(['Curia', 'Joseph'])

    const sent = projectStory(introductions, 3)
    expect(sent.drafts.map((draft) => [draft.id, draft.status])).toEqual([
      ['john-maya', 'Sent'],
      ['john-priya', 'Sent'],
    ])
    expect(sent.messages.at(-1).body).toBe('Both sent.')
    expect(sent.messages[0].body).toBe(introductions.beats[0].message.body)
  })
})
