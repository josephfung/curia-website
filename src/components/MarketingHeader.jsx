import React, { useEffect, useId, useRef, useState } from 'react';
import { isCurrentSection } from '../lib/navCurrent.js';

// The page sections in the main nav. The one you're on is marked with aria-current.
const SECTIONS = [
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/playbook', label: 'Playbook' },
  { href: '/governance', label: 'Governance' },
];

// Must match the breakpoint in styles.css where the inline nav gives way to the menu button.
const MOBILE_QUERY = '(max-width: 720px)';

const DocsIcon = ({ size = 15 }) => (
  <svg className="m-cta-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

// `home` controls how in-page anchors resolve: on the marketing page they stay
// local (#section); on a standalone route like /privacy they jump back to the
// homepage (/#section) so the shared header/footer work from anywhere.
const MarketingHeader = ({ home = true }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuId = useId();

  const links = [
    ...SECTIONS.map(({ href, label }) => ({
      href,
      label,
      current: isCurrentSection(window.location.pathname, href),
    })),
    { href: home ? '#get-started' : '/#get-started', label: 'Get started', current: false },
  ];

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      // A modal over the menu (a play reopened with browser Forward) owns Escape. Closing the menu
      // first would release the two scroll locks out of order and leave the page stuck unscrollable.
      if (document.querySelector('dialog[open]')) return;
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    // Widening past the breakpoint hides the menu; don't leave it open (and the page locked) behind.
    const mobile = window.matchMedia(MOBILE_QUERY);
    const onBreakpoint = (event) => { if (!event.matches) setMenuOpen(false); };

    // The menu covers the page, so stop the page scrolling underneath it.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    mobile.addEventListener('change', onBreakpoint);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      mobile.removeEventListener('change', onBreakpoint);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="m-header" data-menu-open={menuOpen || undefined}>
      <div className="m-container m-header-inner">
        <a className="m-wordmark" href={home ? '#' : '/'} aria-label="Curia">
          <img src="/assets/logo-curia-wordmark.svg" alt="Curia" width="105" height="24" />
        </a>
        <nav className="m-nav" aria-label="Primary">
          {links.map(({ href, label, current }) => (
            <a key={href} href={href} aria-current={current ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="m-header-actions">
          <a className="m-cta m-cta-ghost m-header-docs" href="https://docs.meetcuria.com">
            <DocsIcon />
            <span className="m-label-long">Documentation</span>
            <span className="m-label-short">Docs</span>
          </a>
          <a className="m-cta" href="https://github.com/josephfung/curia">
            <svg className="m-cta-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            <span className="m-label-long">View on GitHub</span>
            <span className="m-label-short">GitHub</span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="m-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Small screens only: the inline nav is hidden there, so the menu button opens this panel. */}
      <div className="m-menu-scrim" hidden={!menuOpen} onClick={() => { closeMenu(); toggleRef.current?.focus(); }} />
      <nav id={menuId} className="m-menu" aria-label="Primary" hidden={!menuOpen}>
        <ul className="m-menu-list">
          {links.map(({ href, label, current }) => (
            <li key={href}>
              <a href={href} aria-current={current ? 'page' : undefined} onClick={closeMenu}>
                {label}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <a className="m-cta m-cta-ghost m-menu-docs" href="https://docs.meetcuria.com" onClick={closeMenu}>
          <DocsIcon size={16} />
          Documentation
        </a>
      </nav>
    </header>
  );
};

export default MarketingHeader;
