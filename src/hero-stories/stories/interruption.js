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
    {
      id: 'flag',
      readMs: 3200,
      message: {
        from: 'Curia',
        body: 'I know you’re in a meeting. Janelle needs a decision on today’s QBR before 2. She’s asking to move it to Thursday. I’ve drafted a reply.',
      },
    },
    {
      id: 'looking',
      readMs: 1400,
      message: { from: 'Joseph', body: 'Thx, looking now.' },
    },
    {
      id: 'sent',
      readMs: 2600,
      message: { from: 'Joseph', body: 'Sent. Good catch. Pls move today’s QBR too. Go with Janelle’s timing.' },
    },
    {
      id: 'ack',
      message: { from: 'Curia', body: 'Got it, boss.' },
    },
  ],
}
