import React from 'react';
import MarketingHeader from '../components/MarketingHeader.jsx';
import MarketingFooter from '../components/MarketingFooter.jsx';
import Faq from '../components/Faq.jsx';
import DelegationSection from '../components/DelegationSection.jsx';
import TrustSection from '../components/TrustSection.jsx';
import IntegrationsSection from '../components/IntegrationsSection.jsx';
import HeroStories from '../hero-stories/HeroStories.jsx';
import ControlSection from '../components/ControlSection.jsx';
import EaSection from '../components/EaSection.jsx';
import QuoteFigure from '../components/QuoteFigure.jsx';
import { visibleQuotes } from '../lib/quotes.js';

/* Asset paths are absolute — files live in public/assets/ and are served at /assets/ */

const Hero = () => (
  <section className="m-hero">
    <div className="m-container m-hero-layout">
      <div className="m-hero-copy">
        <h1 className="m-hero-title">The luxury of knowing it’s handled</h1>
        <p className="m-hero-lede">
          Curia learns your priorities, handles your inbox and calendar, and keeps
          delegated projects moving. You get room to do your best work.
        </p>
      </div>
      <HeroStories />
    </div>
  </section>
);

const GetStartedSection = () => (
  <section className="m-section" id="get-started">
    <div className="m-container">
      {/* Install details live on /pricing; the #get-started anchor stays so old links still land here. */}
      <h2 className="m-section-title">Run it yourself, or have us run it.</h2>
      <p className="m-section-lede">
        Curia is free and open source to self-host. If you would rather not run a server,
        we set it up and run it for you.
      </p>
      <div className="m-gs-teaser">
        <a className="m-cta" href="/pricing">Compare the options</a>
        <a className="m-cta m-cta-ghost" href="https://calendly.com/jbfung/curia">Book a conversation</a>
      </div>
    </div>
  </section>
);

// One quote plus the founder line; the full set lives on /pricing.
// Prefer the meetings quote, fall back to any published one, and show the
// founder line alone (without the "more" link) if none is published yet.
const proofQuote = visibleQuotes.find((q) => q.id === 'meetings') ?? visibleQuotes[0];

const ProofSection = () => (
  <section className="m-section m-section-managed m-proof" id="proof">
    <div className="m-container m-gs-proof">
      <div className="m-bio">
        <div className="m-bio-rule"></div>
        <div className="m-bio-name">Built by a CEO, for himself first.</div>
        <p className="m-bio-body">
          Joseph Fung is a seasoned tech CEO and founder. He built Curia because it is the
          system he always wished he had.
        </p>
        {proofQuote && <a className="m-bio-link" href="/pricing#managed">More from people using Curia →</a>}
      </div>
      {proofQuote && (
        <div className="m-quotes">
          <QuoteFigure q={proofQuote} />
        </div>
      )}
    </div>
  </section>
);

const FaqSection = () => {
  const faqs = [
    { q: 'Who is Curia for?',                        a: 'Experienced CEOs, founders, and principals whose work spans email, calendar, relationships, and follow-through, and who want an office with more continuity, control, and memory.' },
    // Developer questions (adding agents via MCP, API stability) live in the docs, not here.
    {
      q: 'Where does Curia run?',
      a: (
        <>
          Self-hosted, anywhere you can run Docker: a laptop, a VPS, your own VPC, or on-premises. With Managed, on a dedicated private instance we run, or in your own cloud. Either way it is single-tenant, so your data is never pooled with anyone else&rsquo;s, and it reaches only the AI model provider you choose.{' '}
          <a href="/pricing">Compare the two</a>.
        </>
      ),
    },
    {
      q: 'Is Curia secure?',
      a: (
        <>
          Its security is auditable, not asserted. Curia runs single-tenant on your infrastructure, secrets never touch the LLM, every action is logged, and the codebase is continuously scanned. See its{' '}
          <a href="https://securityscorecards.dev/viewer/?uri=github.com/josephfung/curia">OpenSSF Scorecard</a>, or read{' '}
          <a href="/governance">how Curia approaches security and governance</a>.
        </>
      ),
    },
    { q: 'How does the audit trail work?',           a: 'Every read, draft, send, and decision is logged with a timestamp, actor, model, and SHA-256 fingerprints of the prompt and response, in append-only Postgres with causal tracing. Only tools hold credentials, and every access is logged.' },
    { q: 'Is Curia an executive assistant replacement?', a: 'It is built to work alongside one, taking the volume off their plate. Without an EA, it can own many responsibilities an executive assistant or chief of staff would, but it is not a person. It works best with clear mandates, connected tools, explicit permissions, and defined escalation rules.' },
    {
      q: 'What does it cost to run?',
      a: (
        <>
          Self-hosted, the software is free under MIT and you pay only for your infrastructure and LLM API usage. Managed is $1,000 a month, all-in, including AI model usage.{' '}
          <a href="/pricing">Compare the two</a>.
        </>
      ),
    },
    {
      q: 'What support do you have?',
      a: (
        <>
          Self-hosted Curia is self-supported: documentation, no warranty, no support contract. If you would rather not run it alone, Managed comes with a named person accountable for your instance.{' '}
          <a href="/pricing">See how Managed works</a>.
        </>
      ),
    },
  ];
  return (
    <section className="m-section" id="faq">
      <div className="m-container">
        <h2 className="m-section-title">A few that always come up.</h2>
        <Faq items={faqs} />
      </div>
    </section>
  );
};

// Home page composition — assembles all homepage sections with the shared header/footer.
const HomePage = () => (
  <>
    <MarketingHeader />
    <Hero />
    <ControlSection />
    <DelegationSection />
    <EaSection />
    <TrustSection />
    <IntegrationsSection />
    <ProofSection />
    <GetStartedSection />
    <FaqSection />
    <MarketingFooter />
  </>
);

export default HomePage;
