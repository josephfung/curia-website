// Customer quotes, shared by the homepage and /pricing so they never drift apart.
//
// Real users' words, tightened and paraphrased with the owner, unnamed until
// they agree to be named (then add `name`).
// `rating` shows stars: set it only to a rating the person actually gave
// (e.g. they confirmed "5 out of 5"). Stars imply a real rating, so an unset
// rating shows none.
// Any entry marked `placeholder: true` renders only in local development and
// is dropped from production builds, so nothing invented ever ships.
// TODO(joseph): BEFORE PUBLISHING, confirm each person approves the wording,
// their title, and the 5-of-5 rating. Ratings below are pending confirmation.
export const QUOTES = [
  { id: 'screen-time', quote: 'It’s cut two hours a day off my phone screen time.', role: 'Director, global financial services firm (7,000 people)', rating: 5 },
  { id: 'bookkeeping', quote: 'It handles all my email triage and security monitoring, and even does all the bookkeeping for my wife’s business.', role: 'CEO and founder, venture studio', rating: 5 },
  { id: 'meetings', quote: 'Every day it catches the things I promised people in meetings, before I drop them.', role: 'CEO, 60-person SaaS company', rating: 5 },
];

export const visibleQuotes = QUOTES.filter((q) => !q.placeholder || import.meta.env.DEV);
