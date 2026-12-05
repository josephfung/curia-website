import React from 'react';

// "You stay in control": answers the research's top concerns (reputation
// risk, sensitive information) on the homepage instead of two clicks deep.
// Every claim here is already made, in more detail, on /capabilities and
// /governance; keep them in sync if either changes.
const items = [
  {
    title: 'Nothing goes out without your say-so.',
    body: 'Curia drafts and you approve. Once you allow it, it sends routine replies itself, at most ten a day, and tells you which ones it held back and why.',
  },
  {
    title: 'It knows when to bring you in.',
    body: 'Ambiguous urgency, sensitive replies, conflicting priorities and anything outside its authority come to you first.',
  },
  {
    title: 'The AI never sees your secrets.',
    body: 'Keys, passwords and card numbers go from the vault straight to the tool, never to the model. By design, not by policy.',
  },
  {
    title: 'See everything it did, and why.',
    body: 'Every action is logged with its reasoning, in an audit trail that stays on your own instance.',
  },
];

const ControlSection = () => (
  <section className="m-section" id="control">
    <div className="m-container">
      <h2 className="m-section-title">You stay in control.</h2>
      <p className="m-section-lede">
        Start with the everyday details and your sign-off on anything that goes out in your
        name. Curia takes on more only as you allow it.
      </p>
      <div className="m-pillars m-pillars-4">
        {items.map((item) => (
          <div className="m-pillar" key={item.title}>
            <div className="m-pillar-rule"></div>
            <h3 className="m-pillar-title">{item.title}</h3>
            <p className="m-pillar-body">{item.body}</p>
          </div>
        ))}
      </div>
      <p className="m-trust-links">
        <a href="/governance">How Curia handles privacy and control →</a>
      </p>
    </div>
  </section>
);

export default ControlSection;
