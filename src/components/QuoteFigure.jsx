import React from 'react';

// Star rating. Only rendered for a rating the person actually gave (see lib/quotes.js).
export const Stars = ({ rating }) => (
  <div className="m-quote-stars" role="img" aria-label={`Rated ${rating} out of 5`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <svg key={n} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className={n <= rating ? 'is-on' : ''}>
        <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
      </svg>
    ))}
  </div>
);

// One quote: stars (if rated), the words, and the attribution.
const QuoteFigure = ({ q }) => (
  <figure className={`m-quote${q.placeholder ? ' is-placeholder' : ''}`}>
    {/* Unrated quotes show grey stars in development only, to preview the layout. */}
    {q.rating ? <Stars rating={q.rating} /> : import.meta.env.DEV ? <Stars rating={0} /> : null}
    <blockquote><p>{q.quote}</p></blockquote>
    <figcaption>
      {q.name && <span className="m-quote-name">{q.name}</span>}
      <span className="m-quote-role">{q.role}</span>
    </figcaption>
  </figure>
);

export default QuoteFigure;
