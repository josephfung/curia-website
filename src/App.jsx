import React, { Suspense, lazy } from 'react';
import HomePage from './pages/HomePage.jsx';
import CapabilitiesPage from './pages/CapabilitiesPage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import GovernancePage from './pages/GovernancePage.jsx';
import PricingPage from './pages/PricingPage.jsx';
import { useRouteMetadata } from './lib/useRouteMetadata.js';

// Loaded on demand: the Playbook carries every play's prompt text and its icons, which the
// other pages don't need.
const PlaybookPage = lazy(() => import('./pages/PlaybookPage.jsx'));

// Tiny path-based router — no router dependency for a small static site.
// Trailing slashes are normalized so /x and /x/ both match. Cloudflare Pages
// serves index.html for unmatched paths via its default SPA fallback (no
// _redirects file — a /privacy /index.html 200 rewrite there 308-loops to /).
const App = () => {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  // /playbook/<slug> opens a play's pop-up over the list; the page manages that URL itself.
  const isPlaybook = path === '/playbook' || path.startsWith('/playbook/');
  useRouteMetadata(isPlaybook ? '/playbook' : path);
  if (isPlaybook) {
    return (
      <Suspense fallback={null}>
        <PlaybookPage />
      </Suspense>
    );
  }
  if (path === '/privacy') return <PrivacyPage />;
  if (path === '/capabilities') return <CapabilitiesPage />;
  if (path === '/governance') return <GovernancePage />;
  // /get-started is kept as an alias for links shared before the page moved to /pricing.
  if (path === '/pricing' || path === '/get-started') return <PricingPage />;
  return <HomePage />;
};

export default App;
