import React, { useEffect, useMemo, useRef, useState } from 'react';
import MarketingHeader from '../components/MarketingHeader.jsx';
import MarketingFooter from '../components/MarketingFooter.jsx';
import CategoryChips from '../components/playbook/CategoryChips.jsx';
import PlayCard from '../components/playbook/PlayCard.jsx';
import PlayDialog from '../components/playbook/PlayDialog.jsx';
import { PLAYS, PLAYS_BY_SLUG } from '../playbook/plays.js';
import { filterPlays } from '../playbook/filter.js';
import { playbookHref, readPlaybookUrl } from '../playbook/url.js';

const SLUGS = new Set(PLAYS_BY_SLUG.keys());

const KIND_OPTIONS = [
  { value: null, label: 'All' },
  { value: 'play', label: 'Copy and use' },
  { value: 'built-in', label: 'Built in' },
];

const readLocation = () => readPlaybookUrl(window.location.pathname, window.location.search, SLUGS);

// The page keeps its whole state (open play, category, search) in the URL, so any view can be
// shared. Search and filter changes replace the history entry; opening a play adds one, so the
// browser's back button closes it.
const PlaybookPage = () => {
  const [state, setState] = useState(readLocation);
  const { slug, category, q, kind } = state;
  const openerRef = useRef(null);

  useEffect(() => {
    const onPopState = () => setState(readLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const update = (changes) => {
    const next = { ...state, ...changes };
    window.history.replaceState(window.history.state, '', playbookHref(next));
    setState(next);
  };

  const openPlay = (playSlug, opener) => {
    openerRef.current = opener ?? null;
    window.history.pushState({ playbookDialog: true }, '', playbookHref({ slug: playSlug, category, q, kind }));
    setState({ ...state, slug: playSlug });
  };

  // If this visit opened the play, step back through history so Back and Forward stay
  // consistent. A visitor who arrived on a play's link has no list entry to go back to (it
  // would leave the site), so swap the URL for the list instead.
  const closePlay = () => {
    if (window.history.state?.playbookDialog) {
      window.history.back();
    } else {
      window.history.replaceState(null, '', playbookHref({ category, q, kind }));
      setState({ ...state, slug: null });
    }
  };

  // Return focus to the card that opened the play, once the dialog has gone.
  useEffect(() => {
    if (slug === null && openerRef.current) {
      openerRef.current.focus();
      openerRef.current = null;
    }
  }, [slug]);

  const open = slug ? PLAYS_BY_SLUG.get(slug) : null;
  const visible = useMemo(() => filterPlays(PLAYS, { category, q, kind }), [category, q, kind]);

  return (
    <>
      <MarketingHeader home={false} />
      <main className="m-section m-playbook">
        <div className="m-container">
          <h1 className="m-section-title" style={{ marginBottom: 24 }}>The Playbook</h1>
          <p className="m-hero-lede" style={{ marginBottom: 48 }}>
            Ready-made plays for getting more out of Curia. Copy one and hand it to Curia, or to
            any agent you use. Plays marked built in are things Curia already does for you, out of
            the box.
          </p>

          <div className="m-play-toolbar">
            <label className="m-play-search">
              <span className="sr-only">Search plays</span>
              <input
                type="search"
                placeholder="Search plays…"
                value={q}
                onChange={(e) => update({ q: e.target.value })}
              />
            </label>
            <p className="m-play-count" aria-live="polite">
              {visible.length} {visible.length === 1 ? 'play' : 'plays'}
            </p>
          </div>
          <div className="m-play-kinds" role="group" aria-label="Show">
            {KIND_OPTIONS.map((option) => (
              <button
                key={option.label}
                type="button"
                className="m-play-kind"
                aria-pressed={kind === option.value}
                onClick={() => update({ kind: option.value })}
              >
                {option.label}
              </button>
            ))}
          </div>
          <CategoryChips selected={category} onSelect={(id) => update({ category: id })} />

          {visible.length > 0 ? (
            <div className="m-play-grid">
              {visible.map((play) => (
                <PlayCard
                  key={play.slug}
                  play={play}
                  href={playbookHref({ slug: play.slug, category, q, kind })}
                  onOpen={openPlay}
                />
              ))}
            </div>
          ) : (
            <div className="m-play-empty">
              <p>No plays match.</p>
              <button type="button" className="m-cta m-cta-ghost" onClick={() => update({ category: null, q: '', kind: null })}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </main>
      {open && <PlayDialog play={open} onClose={closePlay} />}
      <MarketingFooter home={false} />
    </>
  );
};

export default PlaybookPage;
