/** Worth an interruption. Edit copy and readMs here. readMs is the pause before the next beat. */

export const interruption = {
  id: 'interruption',
  surface: 'signal',
  tab: 'Worth an interruption',
  tabShort: 'Interruption',
  caption: 'Curia flagged the email and had a reply ready. Joseph made the call.',
  source: 'Illustrative dialogue based on an inbox alert.',
  contact: 'Curia',
  beats: [
    { id: 'flag-typing', readMs: 700, typing: { from: 'Curia' } },
    {
      id: 'flag',
      readMs: 2800,
      message: {
        from: 'Curia',
        body: 'I know you’re in a meeting. Janelle emailed and needs a decision on today’s QBR before 2. I’ve drafted a reply.',
      },
    },
    { id: 'looking-typing', readMs: 650, typing: { from: 'Joseph' } },
    {
      id: 'looking',
      readMs: 1200,
      message: { from: 'Joseph', body: 'Thx, looking now.' },
    },
    { id: 'sent-typing', readMs: 650, typing: { from: 'Joseph' } },
    {
      id: 'sent',
      readMs: 2200,
      message: { from: 'Joseph', body: 'Sent. Good catch. Pls let the SLT know about the new time' },
    },
    { id: 'ack-typing', readMs: 700, typing: { from: 'Curia' } },
    {
      id: 'ack',
      message: { from: 'Curia', body: 'Got it, boss.' },
    },
  ],
}
