import { useLayoutEffect } from 'react';

// Per-route document metadata. The '/' entry defines the homepage defaults used
// both to set metadata on the homepage itself and to restore defaults on cleanup
// when navigating away from another route.
const META = {
  '/': {
    title: 'Curia — Private, open-source AI executive assistant',
    description:
      'One point of contact backed by specialist agents for your inbox, calendar, meetings, relationships, research, and ongoing work. Open source: run it yourself, or have it run for you.',
    ogTitle: 'Curia — Private, open-source AI executive assistant',
    ogDescription:
      'Curia runs specialist agents with standing mandates, private memory, explicit permissions, and clear escalation rules.',
  },
  '/capabilities': {
    // em-dash in brand title is the allowed exception; do not remove
    title: 'Curia Capabilities — What Curia Can Take Off Your Plate',
    description:
      'See how Curia handles inbox triage, scheduling, meeting follow-up, relationship memory, research, standing orders, and multi-step executive work.',
  },
  '/pricing': {
    // em-dash in brand title is the allowed exception; do not remove
    title: 'Curia Pricing — Self-Hosted or Managed',
    description:
      'Run Curia yourself for free under the MIT licence, or have it set up and run for you for $1,000 a month, all-in. Compare the two and book a conversation.',
  },
  '/governance': {
    // em-dash in brand title is the allowed exception; do not remove
    title: 'Curia Governance — Private by Design, Yours to Keep',
    description:
      'Why hosting your own agent beats trusting a platform: no ads, no honeypot, secrets the AI never sees, an audit trail you own, and your choice of model.',
  },
  '/playbook': {
    // em-dash in brand title is the allowed exception; do not remove
    title: 'Curia Playbook — Plays for Getting More From Your Agent',
    description:
      'Ready-made plays for briefings, email, calendar, travel, finance and more. Copy one and hand it to Curia, or to any agent you use.',
  },
};
// /get-started is an alias of /pricing (see App.jsx).
META['/get-started'] = META['/pricing'];

// The homepage defaults, used to restore metadata when leaving a non-home route.
const HOME = META['/'];

function setMeta(name, attr, value) {
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function useRouteMetadata(path) {
  // A layout effect runs before every child's regular effect, so a page that sets a more
  // specific title on mount (the Playbook's play pop-up) isn't overwritten by these defaults.
  useLayoutEffect(() => {
    const m = META[path];
    // Unknown paths (e.g. /privacy) keep whatever index.html set; don't touch.
    if (!m) return;

    // Apply route-specific metadata. ogTitle/ogDescription fall back to title/description
    // if not explicitly set (capabilities page omits them).
    document.title = m.title;
    setMeta('description', 'name', m.description);
    setMeta('og:title', 'property', m.ogTitle ?? m.title);
    setMeta('og:description', 'property', m.ogDescription ?? m.description);

    return () => {
      // Restore homepage defaults rather than DOM-captured values, so cleanup is
      // always deterministic regardless of order effects or SSR hydration.
      document.title = HOME.title;
      setMeta('description', 'name', HOME.description);
      setMeta('og:title', 'property', HOME.ogTitle);
      setMeta('og:description', 'property', HOME.ogDescription);
    };
  }, [path]);
}
