import React from 'react';

const GITHUB = 'https://github.com/josephfung/curia';

const cards = [
  {
    id: 'private',
    title: 'Private by design.',
    body: 'Your own instance, hosted where you choose. Your data stays out of a shared Curia platform.',
    art: 'boundary',
  },
  {
    id: 'source',
    title: 'Open source. Make it yours.',
    body: 'See how it works. Extend it. Tailor it to the way you work.',
    art: 'documents',
  },
  {
    id: 'playbook',
    title: 'Comes knowing the job.',
    body: 'Built around the work patterns of experienced executive assistants.',
    art: 'playbook',
  },
];

const links = [
  { href: '/governance', label: 'Explore privacy & control →' },
  { href: GITHUB, label: 'View the source ↗', external: true },
];

function BoundaryArt() {
  return (
    <img
      className="m-trust-art m-trust-picture"
      src="/assets/trust/private-by-design.png"
      alt=""
    />
  );
}

function DocumentsArt() {
  return (
    <img
      className="m-trust-art m-trust-picture"
      src="/assets/trust/make-it-yours.png"
      alt=""
    />
  );
}

function PlaybookArt() {
  return (
    <img
      className="m-trust-art m-trust-picture"
      src="/assets/trust/comes-knowing.png"
      alt=""
    />
  );
}

const arts = {
  boundary: BoundaryArt,
  documents: DocumentsArt,
  playbook: PlaybookArt,
};

const TrustSection = () => (
  <section className="m-section" id="governance">
    <div className="m-container">
      <h2 className="m-section-title">Ready to work. Built to trust.</h2>
      <div className="m-trust-grid">
        {cards.map((card) => {
          const Art = arts[card.art];
          return (
            <article className="m-trust-card" key={card.id}>
              <Art />
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          );
        })}
      </div>
      <p className="m-trust-links">
        {links.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </p>
    </div>
  </section>
);

export default TrustSection;
