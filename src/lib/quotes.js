// Customer quotes, shared by the homepage and /pricing so they never drift apart.
//
// Real users' words, tightened and paraphrased with the owner, unnamed until
// they agree to be named (then add `name`).
// `rating` shows stars: set it only to a rating the person actually gave.
// `confirmed` gates publication: set it to true only once the person has
// approved the wording, their title and the rating. Unconfirmed quotes render
// in local development (so screenshots can be sent for approval) and are
// dropped from production builds, so nothing unapproved ever ships.
// TODO(joseph): set `confirmed: true` on each quote as its approval comes in.
export const QUOTES = [
  { id: 'screen-time', quote: 'It’s cut two hours a day off my phone screen time.', role: 'Director, global financial services firm (7,000 people)', rating: 5, confirmed: false },
  { id: 'bookkeeping', quote: 'It handles all my email triage and security monitoring, and even does all the bookkeeping for my wife’s business.', role: 'CEO and founder, venture studio', rating: 5, confirmed: false },
  { id: 'meetings', quote: 'Every day it catches the things I promised people in meetings, before I drop them.', role: 'CEO, 60-person SaaS company', rating: 5, confirmed: false },
];

export const visibleQuotes = QUOTES.filter((q) => q.confirmed || import.meta.env.DEV);

// Dev-only warning so an unconfirmed quote is never mistaken for a published one.
if (import.meta.env.DEV) {
  const pending = QUOTES.filter((q) => !q.confirmed).map((q) => q.id);
  if (pending.length) console.warn(`[quotes] not yet confirmed, hidden in production: ${pending.join(', ')}`);
}
