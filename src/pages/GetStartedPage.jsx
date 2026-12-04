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
      'The open-source Curia core: inbox, calendar, meetings, relationships and follow-through',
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
    priceNote: 'More than the software. Limited to a small number of executives, each personally supported.',
    forWho: 'For executives who want everything Curia can do, without running a server.',
    includes: [
      'Everything in Self-hosted',
      'Specialized agents and skills beyond the open-source core',
      'Custom agents and skills built for your work',
      'Hardened browser and residential proxy, so Curia can do more on the web',
      'Security monitoring, uptime and performance handled, the work your IT team would otherwise do',
      'A dedicated private instance we host, or one we run in your own cloud',
      'Setup and guided onboarding with you and, if you have one, your EA',
      'Direct influence on the roadmap',
      'A named person to call, personally accountable for your instance',
    ],
    cta: { label: 'Book a conversation', href: BOOK },
    ctaNote: 'No sign-up. A short call to see whether Managed is the right fit.',
  },
];

// [row label, self-hosted, managed]
const COMPARISON = [
  ['Price', 'Free, plus your server and AI model usage', '$1,000 per month'],
  ['Agents and skills', 'The open-source core', 'The core, plus specialized agents and skills not in the open-source release'],
  ['Custom agents and skills', 'Build your own from the docs', 'Built for you'],
  ['Web capabilities', 'Standard sandboxed browser', 'Hardened browser and residential proxy'],
  ['Where it runs', 'Your infrastructure', 'A dedicated private instance, ours or your cloud'],
  ['Setup', 'You or your IT team: about 5 minutes to install, then an hour or two to connect accounts', 'Done for you'],
  ['Getting to know you', 'Curia invites you to a first conversation', 'The same, plus guided onboarding with us'],
  ['Updates and security patches', 'You apply them', 'Handled'],
  ['Security monitoring, uptime and performance', 'You', 'Handled'],
  ['Roadmap', 'Issues and contributions on GitHub', 'Direct influence'],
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

// Real users' words, tightened and paraphrased with the owner, unnamed until
// they agree to be named (then add `name`).
// `rating` shows stars: set it only to a rating the person actually gave
// (e.g. they confirmed "5 out of 5"). Stars imply a real rating, so an unset
// rating shows none.
// Any entry marked `placeholder: true` renders only in local development and
// is dropped from production builds, so nothing invented ever ships.
// TODO(joseph): BEFORE PUBLISHING, confirm each person approves the wording,
// their title, and the 5-of-5 rating. Ratings below are pending confirmation.
const QUOTES = [
  { quote: 'It’s cut two hours a day off my phone screen time.', role: 'Director, global financial services firm (7,000 people)', rating: 5 },
  { quote: 'It handles all my email triage and security monitoring, and even does all the bookkeeping for my wife’s business.', role: 'CEO and founder, venture studio', rating: 5 },
  { quote: 'Every day it catches the things I promised people in meetings, before I drop them.', role: 'CEO, 60-person SaaS company', rating: 5 },
];

const Stars = ({ rating }) => (
  <div className="m-quote-stars" role="img" aria-label={`Rated ${rating} out of 5`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <svg key={n} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className={n <= rating ? 'is-on' : ''}>
        <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
      </svg>
    ))}
  </div>
);
const visibleQuotes = QUOTES.filter((q) => !q.placeholder || import.meta.env.DEV);

const FAQS = [
  {
    q: 'What does Managed add to the open-source version?',
    a: 'Both start from the same open-source core. Managed adds specialized agents and skills that are not in the open-source release, custom agents and skills built for your work, a hardened browser and residential proxy that let Curia do more on the web, and the security monitoring, uptime and performance work an IT team would otherwise take on.',
  },
  {
    q: 'Why is Managed $1,000 a month?',
    a: 'Because it is more than software, and there is only room for a few. Each managed instance is set up, run and personally answered for, gets custom agents and skills, and has a direct say in what Curia builds next. Keeping the number of clients small is what makes that possible.',
  },
  {
    q: 'Can I switch between them later?',
    a: 'Yes. Your data is yours either way. Moving from Managed to self-hosted means leaving behind the Managed-only agents, skills and tooling.',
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
          <h1 className="m-section-title m-gs-title">Two ways to get started with Curia.</h1>
          <p className="m-hero-lede">
            Run the open-source core yourself for free, or have us set up and run Curia for
            you, with more agents, more capabilities and a person accountable for it.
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
                    {/* Unrated quotes show grey stars in development only, to preview the layout. */}
                    {q.rating ? <Stars rating={q.rating} /> : import.meta.env.DEV ? <Stars rating={0} /> : null}
                    <blockquote><p>{q.quote}</p></blockquote>
                    <figcaption>
                      {q.name && <span className="m-quote-name">{q.name}</span>}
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
                infrastructure you control, and add your own agents and skills.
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
          <p className="m-section-lede">Talk it through. We will tell you honestly whether Curia suits the way you work, and which option fits.</p>
          <a className="m-cta m-cta-light" href={BOOK}>Book a conversation</a>
        </div>
      </section>
    </main>
    <MarketingFooter home={false} />
  </>
);

export default GetStartedPage;
