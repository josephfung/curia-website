import React from 'react';
import MarketingHeader from '../components/MarketingHeader.jsx';
import MarketingFooter from '../components/MarketingFooter.jsx';
import Faq from '../components/Faq.jsx';

// Get started: a pricing-style page comparing the two ways to run Curia.
// The only conversion is a conversation (no sign-up or checkout); the
// self-host path stays fully documented here so technical visitors can
// off-ramp without talking to anyone.

const BOOK = 'https://calendly.com/jbfung/curia';
const GITHUB = 'https://github.com/josephfung/curia';
const DOCS_EXPECT = 'https://docs.meetcuria.com/get-started/what-to-expect';

const PLANS = [
  {
    id: 'self-hosted',
    name: 'Self-hosted',
    price: 'Free',
    priceNote: 'MIT-licensed. You pay only for your server and AI model usage.',
    forWho: 'For offices with someone technical who will install, update and look after a server.',
    includes: [
      'The complete Curia software, every capability',
      'Runs on infrastructure you control',
      'Your choice of AI model, including one on your own hardware',
      'Documentation, and issues on GitHub',
    ],
    youHandle: 'You handle installation, updates, monitoring and backups.',
    cta: { label: 'Install it yourself', href: '#self-host', ghost: true },
  },
  {
    id: 'managed',
    name: 'Managed',
    price: '$1,000',
    pricePer: '/month',
    priceNote: 'We set up Curia, run it, and keep it working for you.',
    forWho: 'For executives who want the office without the server.',
    includes: [
      'Everything in Self-hosted',
      'A dedicated private instance we host, or one we run in your own cloud',
      'Email, calendar, messaging and voice connected for you',
      'Guided onboarding with you and, if you have one, your EA',
      'Updates, security patches, monitoring and backups handled',
      'Custom desks built with you for the work you hand over',
      'A named person to call, personally accountable for your instance',
    ],
    cta: { label: 'Book a conversation', href: BOOK },
    ctaNote: 'No sign-up. A short call to see whether Curia fits your office.',
  },
];

// [row label, self-hosted, managed]
const COMPARISON = [
  ['Price', 'Free, plus your server and AI model usage', '$1,000 per month'],
  ['Software', 'The same open-source code', 'The same open-source code'],
  ['Where it runs', 'Your infrastructure', 'A dedicated private instance, ours or your cloud'],
  ['Setup', 'You or your IT team: about 5 minutes to install, then an hour or two to connect accounts', 'Done for you'],
  ['Getting to know you', 'Curia invites you to a first conversation', 'The same, plus guided onboarding with us'],
  ['Updates and security patches', 'You apply them', 'Handled'],
  ['Monitoring and backups', 'You', 'Handled'],
  ['Custom desks', 'Build your own from the docs', 'Built with you'],
  ['Who can see your data', 'Only you', 'You, and our operator as set out in your agreement'],
  ['Support', 'Documentation and GitHub issues, no warranty', 'A named person you can call'],
  ['Technical skill needed', 'Comfortable running a server', 'None'],
];

const STEPS = [
  {
    title: 'Book a conversation',
    body: 'We talk through how you work, what you would hand over first, and where Curia should run. No obligation.',
  },
  {
    title: 'We set it up',
    body: 'We stand up your private instance, connect your accounts, and agree what Curia may do on its own and what comes to you first.',
  },
  {
    title: 'You meet Curia',
    body: 'Curia invites you to a first conversation, by voice or chat. It starts with your sign-off on anything that goes out in your name, and takes on more as you choose.',
  },
];

// Real quotes only, with the person's permission to be named. Placeholders
// render in local development so the layout can be reviewed, and are dropped
// from production builds so nothing invented ever ships.
// TODO(joseph): replace each placeholder with a real quote, name and role,
// and set `placeholder: false`.
const QUOTES = [
  { quote: 'Placeholder for a real quote from a Curia user.', name: 'Name', role: 'Role, organization', placeholder: true },
  { quote: 'Placeholder for a real quote from a Curia user.', name: 'Name', role: 'Role, organization', placeholder: true },
  { quote: 'Placeholder for a real quote from a Curia user.', name: 'Name', role: 'Role, organization', placeholder: true },
];
const visibleQuotes = QUOTES.filter((q) => !q.placeholder || import.meta.env.DEV);

const FAQS = [
  {
    q: 'Is the software different between the two?',
    a: 'No. Managed runs the same open-source Curia you can install yourself. You are paying for the setup, the running and the person accountable for it, not for extra features.',
  },
  {
    q: 'Can I switch between them later?',
    a: 'Yes. It is the same software, so an instance and its data can move from self-hosted to managed, or back, whenever it suits you.',
  },
  {
    // TODO(joseph): confirm how model usage is billed on Managed before publishing.
    q: 'Is AI model usage included in Managed?',
    a: 'Model usage is billed at cost, with no markup, so you only pay for what Curia actually uses.',
  },
  {
    q: 'Who can see my data on Managed?',
    a: (
      <>
        Your instance is single-tenant: it is never pooled with anyone else&rsquo;s. What our operator can access is set out in your agreement, and you can choose to run it in your own cloud instead. See{' '}
        <a href="/governance">how Curia approaches privacy and control</a>.
      </>
    ),
  },
  {
    q: 'What happens on the call?',
    a: 'We talk about your week, what you would like off your plate, and any security or IT requirements. If Curia is not the right fit, we will say so.',
  },
];

const PlanCard = ({ plan }) => (
  <article className={`m-plan${plan.id === 'managed' ? ' m-plan-featured' : ''}`} aria-labelledby={`plan-${plan.id}`}>
    <h2 className="m-plan-name" id={`plan-${plan.id}`}>{plan.name}</h2>
    <div className="m-plan-price">
      <span className="m-plan-amount">{plan.price}</span>
      {plan.pricePer && <span className="m-plan-per">{plan.pricePer}</span>}
    </div>
    <p className="m-plan-note">{plan.priceNote}</p>
    <p className="m-plan-for">{plan.forWho}</p>
    <ul className="m-plan-list">
      {plan.includes.map((item) => <li key={item}>{item}</li>)}
    </ul>
    {plan.youHandle && <p className="m-plan-handle">{plan.youHandle}</p>}
    <div className="m-plan-action">
      <a className={`m-cta${plan.cta.ghost ? ' m-cta-ghost' : ''} m-plan-cta`} href={plan.cta.href}>{plan.cta.label}</a>
      {plan.ctaNote && <p className="m-plan-ctanote">{plan.ctaNote}</p>}
    </div>
  </article>
);

const GetStartedPage = () => (
  <>
    <MarketingHeader home={false} />
    <main>
      <section className="m-section m-gs-top">
        <div className="m-container">
          <h1 className="m-section-title m-gs-title">Two ways to run your office.</h1>
          <p className="m-hero-lede">
            Run Curia yourself for free, or have us run it for you. Either way it is the same
            open-source software, private to you.
          </p>
          <div className="m-plans">
            {PLANS.map((plan) => <PlanCard key={plan.id} plan={plan} />)}
          </div>
        </div>
      </section>

      <section className="m-section" id="compare">
        <div className="m-container">
          <h2 className="m-section-title">Side by side.</h2>
          <div className="m-compare-wrap">
            <table className="m-compare">
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Feature</span></th>
                  <th scope="col">Self-hosted</th>
                  <th scope="col" className="m-compare-featured">Managed</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(([label, self, managed]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{self}</td>
                    <td className="m-compare-featured">{managed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="m-section m-section-managed" id="managed">
        <div className="m-container">
          <div className="m-eyebrow m-section-eyebrow-managed">Managed</div>
          <h2 className="m-section-title m-section-title-managed">From first call to first conversation.</h2>
          <ol className="m-steps">
            {STEPS.map((step, i) => (
              <li className="m-step" key={step.title}>
                <span className="m-step-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="m-step-title">{step.title}</h3>
                <p className="m-pillar-body">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="m-gs-proof">
            <div className="m-bio">
              <div className="m-bio-rule"></div>
              <div className="m-bio-name">Joseph Fung</div>
              <p className="m-bio-body">
                Seasoned tech CEO and founder. Built Curia because it is the system he
                always wished he had. He is personally accountable for every managed instance.
              </p>
              <a className="m-bio-link" href="https://www.linkedin.com/in/josephfung/">LinkedIn →</a>
            </div>
            {visibleQuotes.length > 0 && (
              <div className="m-quotes">
                {visibleQuotes.map((q, i) => (
                  <figure className={`m-quote${q.placeholder ? ' is-placeholder' : ''}`} key={i}>
                    <blockquote><p>{q.quote}</p></blockquote>
                    <figcaption>
                      <span className="m-quote-name">{q.name}</span>
                      <span className="m-quote-role">{q.role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>

          <div className="m-hero-actions">
            <a className="m-cta" href={BOOK}>Book a conversation</a>
            <span className="m-managed-cta-note">$1,000 per month. No sign-up to talk.</span>
          </div>
        </div>
      </section>

      <section className="m-section" id="self-host">
        <div className="m-container">
          <h2 className="m-section-title">Prefer to run it yourself?</h2>
          <div className="m-getstarted">
            <div>
              <p className="m-pillar-body" style={{ fontSize: 17, marginBottom: 20, maxWidth: 560 }}>
                Curia is open source and single-tenant. Review the code, deploy it on
                infrastructure you control, and add your own desks.
              </p>
              <div className="m-phases">
                <div className="m-phases-title">Getting started has two phases</div>
                <div className="m-phase">
                  <div className="m-phase-name">Setup</div>
                  <p>
                    Whoever runs Curia. About 5 minutes to install, then an hour or two to connect:
                    Curia&rsquo;s own email, a way to message you, a voice, and access to Google Docs.
                  </p>
                </div>
                <div className="m-phase">
                  <div className="m-phase-name">Onboarding</div>
                  <p>
                    You, the executive. Curia invites you to a first conversation, by voice or chat,
                    and takes it from there.
                  </p>
                </div>
              </div>
              <div className="m-hero-actions">
                <a className="m-cta" href={GITHUB}>View on GitHub</a>
                <a className="m-cta m-cta-ghost" href={DOCS_EXPECT}>What to expect</a>
              </div>
              <div className="m-getstarted-note">
                MIT-licensed · Self-host on your own infrastructure · Browser-based setup
              </div>
            </div>
            <div className="m-prereqs">
              <div className="m-prereqs-title">To install</div>
              <ul className="m-prereqs-list">
                <li><span className="m-mono">docker</span><span>with Compose</span></li>
                <li><span className="m-mono">curl</span><span>to fetch the installer</span></li>
                <li><span className="m-mono">api key</span><span>Anthropic (required)</span></li>
                <li><span className="m-mono">domain</span><span>for HTTPS, set up for you</span></li>
              </ul>
              <div className="m-prereqs-cmd">
                <span className="ts">$</span>
                <span>curl -fsSLO https://github.com/josephfung/curia/releases/latest/download/install.sh</span>
              </div>
              <div className="m-prereqs-cmd">
                <span className="ts">$</span>
                <span>bash install.sh</span>
              </div>
            </div>
          </div>
          <p className="m-gs-offramp">
            Started and would rather hand it over? <a href={BOOK}>Book a conversation</a> and we can take it from there.
          </p>
        </div>
      </section>

      <section className="m-section" id="faq">
        <div className="m-container">
          <h2 className="m-section-title">Questions about getting started.</h2>
          <Faq items={FAQS} />
        </div>
      </section>

      <section className="m-section m-section-dark m-gs-close">
        <div className="m-container">
          <h2 className="m-section-title">Not sure which fits?</h2>
          <p className="m-section-lede">Talk it through. We will tell you honestly whether Curia suits your office, and which way to run it.</p>
          <a className="m-cta m-cta-light" href={BOOK}>Book a conversation</a>
        </div>
      </section>
    </main>
    <MarketingFooter home={false} />
  </>
);

export default GetStartedPage;
