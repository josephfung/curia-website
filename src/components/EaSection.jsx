import React from 'react';

// "Works with your EA": 16 of 18 executives in the Dec 2026 research survey
// had an EA, and "I prefer a human assistant" was a top concern. This frames
// Curia as taking volume off the EA, not replacing them.
// TODO(joseph): confirm the "Working together" column matches how EAs
// actually hand work to Curia today.
const columns = [
  {
    title: 'Off their plate',
    items: [
      'The scheduling back-and-forth',
      'Inbox triage and first drafts',
      'Chasing follow-ups and open commitments',
      'Meeting briefings, minutes and next steps',
    ],
  },
  {
    title: 'Working together',
    items: [
      'Your EA hands Curia work by email or message, like a colleague',
      'Curia coordinates with other executives’ assistants directly',
      'Everyone works from the same record of what was decided and who owes what',
    ],
  },
  {
    title: 'Still human',
    items: [
      'Relationships that need a personal touch',
      'Judgment calls that depend on knowing you',
      'Everything your EA knows that was never written down',
    ],
  },
];

const EaSection = () => (
  <section className="m-section" id="with-your-ea">
    <div className="m-container">
      <h2 className="m-section-title">Works with your EA, not instead of them.</h2>
      <p className="m-section-lede">
        Curia takes the volume off your executive assistant, so their time goes to the work
        only a person can do. No EA? Curia covers much of what one would.
      </p>
      <div className="m-pillars">
        {columns.map((col) => (
          <div className="m-pillar" key={col.title}>
            <div className="m-pillar-rule"></div>
            <h3 className="m-pillar-title">{col.title}</h3>
            <ul className="m-pillar-list">
              {col.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EaSection;
