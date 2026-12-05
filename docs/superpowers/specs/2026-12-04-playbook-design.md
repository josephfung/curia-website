# meetcuria.com — Playbook page

**Date:** 2026-12-04
**Repos:** curia (play content), curia-website (page)
**Branches:** `playbook-page` in curia-website; a new branch in curia for the plays

## Intent

A public library of **plays**: ready-made prompts that get more out of an executive-assistant
agent. Each play is plain-language instructions the reader copies and pastes to Curia (or to any
other agent, such as Claude). The goal is to help Curia owners get the most out of Curia; helping
people with other agents is welcome, not a problem.

Inspired by town.com/routines (layout, coloured category stripes) and poke.com/recipes (per-item
icons), with these deliberate differences:

- Grouped by **type of work**, not by role.
- No integration logos on cards.
- No per-play page and no "get started" button. A play opens in a **pop-up that has its own URL**,
  and its main action is **Copy prompt**.

The page is the **Playbook** (`/playbook`); its entries are **plays**. Once someone hands Curia a
recurring play, it becomes one of Curia's standing orders.

## Goals

- Browse plays by category, search them, open one, and copy its prompt in one click.
- Every play and every filtered view has a URL that can be shared.
- The owner can edit a play's name, summary and prompt by editing one Markdown file.
- The plays live in the **curia repo**, so Curia itself can use them later (for example in the
  onboarding suggestions planned in curia#2862). The website pulls them in at build time.

## Non-goals

- Link previews with the play's own title (needs server rendering: curia-website#18).
- Curia reading the plays at runtime. This design only puts the files where Curia can reach them
  later; making Curia use them is separate work.
- Per-play detail pages, integration logos, role filters, ratings, run counts, sign-up buttons.
- A daily/weekly/monthly filter. The timing shows on each card instead; add a filter later if
  people ask for it.

## Anti-goals (a failure even if it technically works)

- Prompts that only work in Curia: naming internal tools (`task-list`, `scheduler-report`),
  internal agents (`@ceo-inbox`) or Curia file paths. Every prompt must read naturally pasted
  into any capable agent. Curia is expected to work out how to carry out a plain-language play
  itself; if it can't, that's a Curia bug to fix later, not a reason to add Curia-only wording.
- Any personal detail in a prompt: the owner's name, email, phone number, family members,
  employer, or anything copied verbatim from the production instance. The repos are public.
- The page silently shipping with no plays (for example because the fetch failed). A failed fetch
  must fail the build.
- Website deploys depending on a private secret or a token. The curia repo is public; the fetch
  needs no credentials.

## Approaches considered

**Where the plays live**

| | Approach | Trade-off | Verdict |
|---|---|---|---|
| A | In the curia repo; the website fetches them at build time | Curia can use them and ships them with each release; edits go through curia's heavier PR process | **Chosen** |
| B | In the website repo; Curia reads them from meetcuria.com at runtime | Every self-hosted install calls home (clashes with the Governance page), old installs get plays they can't do, and fetched web content becomes instructions | Rejected |
| C | In the website repo now, move them later | Cheap to move, but curia#2862 needs them within weeks | Rejected |

The website follows curia's **`main`** branch, not the latest release: plays are only prompts, so
there's little to gain from waiting for a release.

**File format**

| | Approach | Trade-off | Verdict |
|---|---|---|---|
| A | One Markdown file per play, with front matter | The prompt is plain prose and each edit is a one-file diff; needs a small front-matter reader | **Chosen** |
| B | One YAML file with every play | Long prompts in YAML are fragile to edit; the file would be over 1,500 lines | Rejected |
| C | One JavaScript array | One missing comma or backtick breaks the page | Rejected |

## Decided

### Play files (curia repo)

Location: `plays/<slug>.md` at the root of the curia repo, next to `skills/` and `agents/`. The
filename (without `.md`) is the slug and the URL, so renaming a play's title never breaks links.

```markdown
---
title: Morning briefing
category: briefings
when: Weekdays 8am
icon: sunrise
order: 10
summary: The day at a glance, only the meetings worth noticing, anything overdue, approvals waiting
---
Every weekday at 8am, send me one short email about today…
```

| Field | Rule |
|---|---|
| `title` | Required. Sentence case, short (aim for ≤ 3 words). |
| `category` | Required. One of the nine category ids below. |
| `when` | Required. Free text shown on the card: `Weekdays 8am`, `Fridays`, `Before each meeting`, `When you need it`. |
| `icon` | Required. A Lucide icon name in kebab-case (`sunrise`, `plane`, `heart-pulse`). |
| `order` | Required. Integer that sets the order within the category. Use steps of 10. |
| `summary` | Required. One line, no full stop, ≤ ~100 characters. |
| Body | Required. The prompt, in plain prose. This is exactly what **Copy prompt** copies, with leading and trailing whitespace trimmed. |

Front matter is a flat list of `key: value` strings (plus the integer `order`). No nesting, lists
or multi-line values, so a small parser is enough and no YAML dependency is needed.

A `plays/README.md` explains the format and the prompt-writing rules below, for anyone editing
them. The README is not a play and must be skipped by every reader of the folder.

A curia unit test (vitest, in the existing `tests/unit/` suite) checks every play file: required
fields present, `category` is one of the nine, slugs are lowercase-kebab, `order` is an integer,
body is non-empty. This catches mistakes in the curia PR instead of at the next website build.
The test does not validate Lucide icon names (curia doesn't depend on Lucide); the website build
does that.

Curia does not load the plays yet. They're not copied into the Docker image (`Dockerfile` copies
`src/` and specific files). The future work that makes Curia use them will add that.

### Prompt-writing rules

Every prompt:

- Speaks to the agent in the first person from the reader ("Every weekday at 8am, send me…").
- States its schedule or trigger in the first sentence, matching the card's `when`.
- Says what to include, what to skip, and how short the result should be.
- Says what to do on a quiet day (usually: say so in one line, or don't send anything).
- Directs the action outright: "send me", "add it to my calendar", "merge the duplicates",
  "draft and send the reminder". Prompts do **not** add "ask me first" or "don't do anything
  without me" wording. Approval is Curia's job: its autonomy levels and approval workflow decide
  what needs sign-off. Curia is the primary audience; if another agent pasted the same prompt
  acts without checking, that's that agent's concern, not something to design the prompts around.
  *(Owner decision, 2026-12-04.)*
- Contains no tool names, agent names, file paths, product names of specific integrations
  (say "my calendar", not "Google Calendar"), or personal details.
- Is a reasonable length: most are 80–200 words. Long enough to be specific, short enough to
  read in the pop-up without much scrolling.
- Uses plain placeholders in square brackets where the reader must fill something in
  (`[the route, e.g. Toronto to New York]`), and as few of them as possible.

Plays drawn from the production instance are rewritten from scratch against these rules, never
copied.

### Categories

Nine, by type of work. Ids are what play files use; labels are what the page shows. Lives in one
small file on the website (`src/playbook/categories.js`): id, label, Lucide icon name, stripe
colour. The display order is the table order.

| id | Label |
|---|---|
| `briefings` | Briefings |
| `email` | Email |
| `calendar` | Calendar (includes meetings and family logistics) |
| `people` | People |
| `travel` | Travel |
| `projects` | Projects |
| `finance` | Finance |
| `research` | Research |
| `health` | Health |

Category icons are the builder's choice from Lucide. Stripe colours are the builder's choice: nine
distinct mid-tone colours that sit well on the site's cream background (`--m-bg: #F4EFE6`) next to
the existing teal (`#265058`) and gold (`#B08A3E`). The stripe is decorative; any text in a colour
must meet WCAG AA contrast on its background.

### Fetching plays into the website build

- The fetch runs as a small **Vite plugin** (`buildStart` hook, logic in
  `scripts/fetch-plays.mjs`), not as an npm `prebuild` script. The Cloudflare Pages build command
  isn't visible from the repo, and if it calls `vite build` directly an npm pre-hook would never
  run. A plugin runs however Vite is invoked, in both `vite build` and `vite` dev. *(Builder's
  call, recorded after review.)*
- As a second guard, the Playbook module throws at build time if the glob finds zero plays.
- **Branch previews:** until the curia PR merges, curia `main` has no `plays/`, so a Cloudflare
  preview build of the website PR fails. That's accepted: merge the curia PR first, then retrigger
  the website preview. Before that, preview locally with `CURIA_PLAYS_DIR`. *(Builder's call.)*
- It gets the `plays/` folder from `https://github.com/josephfung/curia` at `main`, with no
  credentials. Recommended method: a shallow, sparse git clone (`--depth 1 --filter=blob:none
  --sparse`, then `sparse-checkout set plays`) into a temporary folder. That avoids the GitHub
  API's 60-requests-per-hour limit for unauthenticated calls and avoids downloading the whole repo.
- It copies the `.md` files (except `README.md`) into `src/playbook/plays/`. That folder is
  git-ignored in curia-website.
- **Local override:** if the `CURIA_PLAYS_DIR` environment variable is set, the script copies from
  that folder instead of cloning (for example `CURIA_PLAYS_DIR=../curia-<branch>/plays npm run
  dev`). This is how the owner previews play edits before pushing them.
- If the clone fails, or yields zero plays, the script exits non-zero and the build fails.
  In dev (`predev`) with neither a successful clone nor `CURIA_PLAYS_DIR`, it may fall back to
  plays already in `src/playbook/plays/` from an earlier run, with a clear warning.
- The page imports the files with Vite's `import.meta.glob('./plays/*.md', { query: '?raw',
  import: 'default', eager: true })` and parses front matter at module load.
- **Website-side validation at build time:** the same checks as curia's test, plus the `icon`
  and each category's icon must be real Lucide icons, and slugs must be unique. Any failure stops
  the build with a message naming the file and the field.

### Rebuilding when plays change

A GitHub Actions workflow in curia (`.github/workflows/playbook-deploy-hook.yml`) runs on pushes
to `main` that touch `plays/**`, and calls a Cloudflare Pages **deploy hook** for curia-website
with a single `curl -X POST`. The hook URL lives in a curia repo secret
(`CF_PAGES_PLAYBOOK_DEPLOY_HOOK`). The owner creates the deploy hook in the Cloudflare dashboard
and adds the secret; the workflow is a no-op with a warning if the secret is missing (so forks
and the first PR don't fail). curia is public, so these Actions minutes are free.

### The page (curia-website)

**Routes**

- `/playbook`: the list.
- `/playbook/<slug>`: the list with that play's pop-up open. An unknown slug shows the list with
  no pop-up (and no error).
- Query parameters `category=<id>` and `q=<text>` hold the filter and search, e.g.
  `/playbook?category=travel&q=weather`. They work on both routes, so closing a pop-up returns to
  the same filtered view.

The app currently reads `window.location.pathname` once, with no client-side navigation
(`src/App.jsx`). The Playbook page manages its own URL with the History API:

- Opening a play: `history.pushState` to `/playbook/<slug>` (keeping the query string).
- Closing it (✕, Esc, click on the backdrop): `history.back()` if the pop-up was opened from the
  list in this visit, otherwise `history.replaceState` to `/playbook` (so a visitor who arrived
  directly on a play link isn't sent off the site).
- Browser back/forward: a `popstate` listener reads the URL and opens or closes the pop-up.
- Typing in search and changing category: `history.replaceState` (one history entry per
  visit, not one per keystroke).

`App.jsx` routes any path starting with `/playbook` to the Playbook page.

**Header:** add **Playbook** to the main nav, between Capabilities and Governance (owner, 2026-12-05).

**Metadata:** add `/playbook` to `useRouteMetadata` (title along the lines of "Curia Playbook —
Plays for Getting More From Your Agent", plus a description). While a pop-up is open,
`document.title` becomes `<Play title> · Curia Playbook` and goes back when it closes. Link
previews stay generic until curia-website#18.

**Layout** (matches the site's `m-` design system, fonts and spacing):

```
The Playbook
Plays for getting more out of Curia, or any agent you use.

[ Search plays…                    ]                      60 plays
(All) (Briefings) (Email) (Calendar) (People) (Travel) (Projects) (Finance) (Research) (Health)

┃ [icon] Morning briefing          ┃ [icon] Evening recap
┃ The day at a glance, only…       ┃ What was sent in your name…
┃ Weekdays 8am · Briefings         ┃ Daily 6:30pm · Briefings
```

- **Intro:** a heading and one or two sentences: what plays are, and that each can be copied to
  Curia or any agent. Exact copy is the builder's call within the site's voice.
- **Category chips:** "All" plus the nine categories, each with its icon. Single select. Buttons
  with `aria-pressed`.
- **Search:** filters as you type. Case-insensitive; matches title, summary and prompt text; with
  several words, every word must match somewhere. Combines with the category filter. The count
  ("60 plays", "3 plays") updates live. An empty result shows a short "No plays match" line with
  a way to clear the filters.
- **Cards:** three columns on desktop, two on tablet, one on mobile. Each card has a coloured left
  stripe (category colour), the play's icon in a small tile, the title, the summary, and a footer
  line `<when> · <category label>`. Each card is a real link (`<a href="/playbook/<slug>">`) so
  middle-click and "open in new tab" work; a normal click opens the pop-up instead of navigating.
- **Order:** with "All", plays are grouped by category in category order, then by `order`. With
  a category selected, by `order`. Search keeps the same order.

**Pop-up**

```
[icon] Morning briefing                                  ✕
Briefings · Weekdays 8am
The day at a glance, only the meetings worth noticing…

┌────────────────────────────────────────────────────┐
│ Every weekday at 8am, send me one short email…     │
└────────────────────────────────────────────────────┘
[Copy prompt]
Paste it to Curia, or to any agent you use.
```

- The prompt shows in a readable box (preserving line breaks; not monospace) that scrolls if
  long.
- **Copy prompt** copies the body with `navigator.clipboard.writeText` and shows "Copied" for
  about two seconds. If the clipboard API is unavailable or refused, select the prompt text and
  show "Press ⌘C / Ctrl+C to copy". There is no "Copy link" button: the address bar already holds
  the play's link. *(Owner decision during the build, 2026-12-04.)*
- Accessible dialog: `role="dialog"`, `aria-modal`, labelled by the title, focus moves into it on
  open and is trapped while open, focus returns to the card on close, page scroll is locked
  behind it.
- On mobile it's a full-height sheet.

**Dependencies:** add `lucide-react`. Import icons by name through its dynamic lookup in a way
that keeps the bundle to the icons actually used. (`lucide-react` exports each icon as a named
component; the builder maps the kebab-case names from play files to components and confirms the
build doesn't pull in the whole set. If the only reliable route is importing every icon, a
generated map of just the used names, written by `fetch-plays.mjs`, is acceptable.)

### Built-in plays (added 2026-12-04, owner decision after review)

Some plays document what Curia already does out of the box, so visitors can learn it. They
live in the same `plays/` folder with `built_in: true` in the front matter. Their body describes
the behaviour plus a few example requests for adjusting it, instead of a prompt.

- Cards show a "Built in" badge; the pop-up shows the description and no copy button.
- A three-way filter above the categories: All · Copy and use · Built in, kept in the URL as
  `kind=play|built-in`.
- A copyable play must not duplicate a built-in: Curia would run both. A dry run on a
  throwaway Curia showed exactly that for Contact cleanup and New contact capture, so those
  (and Meeting debrief) became built-ins.
- Launch built-ins: inbox triage, writing voice, finished tasks, meeting debrief, duplicate
  contacts, new contacts, scheduling access.

### Launch content

All 60 plays in the appendix, with prompts written by the builder to the rules above. The owner
will edit names, summaries and prompts during review, so prompts should be good first drafts, not
polished final copy.

### PRs and order

1. **curia PR:** `plays/` with all 60 files and `README.md`, the unit test, the deploy-hook
   workflow, and a changelog fragment (per curia's `changes/README.md`). Sign-off line on commits
   (DCO).
2. **curia-website PR:** fetch script, Playbook page, nav link, metadata, `lucide-react`. Built and
   previewed locally against the curia branch with `CURIA_PLAYS_DIR`. Merged after the curia PR,
   since production builds fetch from curia `main`.

After both merge, the owner creates the Cloudflare deploy hook and adds the curia secret.

## Left to the builder

- Exact intro copy, stripe colours, category icons, and per-play icons (the appendix suggests
  none; pick fitting Lucide icons).
- Component structure, file names under `src/playbook/`, and CSS (in `styles.css` under the `m-`
  namespace, following the existing patterns).
- Prompt drafts for all 60 plays.
- `order` values (follow the appendix order within each category).
- Whether `fetch-plays.mjs` uses git or another credential-free method, as long as it meets the
  rules above.

## Appendix: launch plays

Slugs are suggestions; keep them short and stable.

### Briefings
| Slug | Title | When | Summary |
|---|---|---|---|
| morning-briefing | Morning briefing | Weekdays 8am | The day at a glance, only the meetings worth noticing, anything overdue, approvals waiting |
| evening-recap | Evening recap | Daily 6:30pm | What was sent in your name today, then only what's unusual |
| week-ahead | Week-ahead plan | Sunday evening | This week's big meetings, deadlines and what to prepare |
| friday-wins | Friday wins | Friday afternoon | What got done, what slipped, what carries over |
| cant-miss-sweep | Can't-miss sweep | Weekdays 5pm | Anything that can't wait until tomorrow |
| monthly-look-back | Monthly look-back | 1st of the month | Where your time went, recurring themes, one thing to change |

### Email
| Slug | Title | When | Summary |
|---|---|---|---|
| needs-a-reply | Needs-a-reply digest | Daily | Only the messages that actually need you |
| unanswered-follow-ups | Unanswered follow-ups | Mornings | Emails you sent that got no reply, with a nudge drafted |
| unsent-drafts | Unsent drafts | Daily 5pm | Drafts sitting in your Drafts folder |
| deadline-catcher | Deadline catcher | Daily | Deadlines buried in email become calendar entries |
| vip-watch | VIP watch | As mail arrives | Pings you when someone on your short list writes |
| noise-sweep | Noise sweep | Monthly | Newsletters you never open, with suggested unsubscribes |

### Calendar
| Slug | Title | When | Summary |
|---|---|---|---|
| tomorrows-heads-up | Tomorrow's heads-up | Daily 8pm | Flags early starts, appointments, travel and unusual locations |
| conflict-check | Conflict check | Friday 2pm | Next week's double-bookings with suggested fixes; silent if clean |
| calendar-health | Calendar health | Weekdays | Back-to-backs, no lunch, missing links or locations |
| meeting-prep | Meeting prep | Before each meeting | Who's coming, your last contact, open items, what to ask |
| attendee-research | Attendee research | Before meetings with new people | A short background on each new face |
| meeting-debrief | Meeting debrief | After meetings | Decisions, owners and follow-up drafts |
| one-on-one-agenda | 1:1 agenda | Before recurring 1:1s | A running agenda built from open items |
| board-prep | Board prep | Before board meetings | The numbers to know and the questions to ask |
| focus-time-guard | Focus-time guard | Weekly | Protects deep-work blocks and suggests moves when they're eaten |
| family-logistics | Family logistics | Sunday | Pickups, kids' events, and overlaps between parents |

### People
| Slug | Title | When | Summary |
|---|---|---|---|
| birthdays-and-gifts | Birthdays & gifts | Weekly | Upcoming birthdays with gift ideas |
| keep-in-touch | Keep in touch | Monthly | People who matter that you haven't spoken to in a while |
| intro-follow-through | Intro follow-through | Weekly | Chases stalled intros and thanks the people who made them |
| new-contact-capture | New contact capture | After meetings | Adds new people with how you met and why they matter |
| contact-cleanup | Contact cleanup | Weekly | Duplicates and out-of-date details |
| feed-review | Feed review | Daily | What your key people posted, with replies worth making |

### Travel
| Slug | Title | When | Summary |
|---|---|---|---|
| trip-detection | Trip detection | Monday | Finds trips in the next 60 days and starts preparing for them |
| trip-pack | Trip pack | Before each trip | Itinerary, confirmations, ground transport, weather, who to see while there |
| confirmation-filing | Confirmation filing | As bookings arrive | Flight and hotel confirmations go into the calendar and itinerary |
| fare-watch | Fare watch | Daily | Alerts you when a route drops below your target price |
| travel-day-weather | Travel-day weather | Before travel | Warns you about storms on travel days |

### Projects
| Slug | Title | When | Summary |
|---|---|---|---|
| commitment-tracker | Commitment tracker | Weekly | Promises you made in email or meetings that are coming due |
| delegation-chase | Delegation chase | Weekly | Work you handed off that hasn't come back |
| decision-log | Decision log | After meetings | A running record of decisions and who owns them |
| goal-check-in | Goal check-in | Monthly | Progress against your goals, and work that's drifting off them |
| renewal-watch | Renewal watch | Weekly | Contracts, notice periods and licences coming up |
| decision-stress-test | Decision stress test | When you need it | Pre-mortem, the strongest counter-arguments, options you missed |
| project-digest | Project digest | Weekly | What changed on your projects without you asking anyone |

### Finance
| Slug | Title | When | Summary |
|---|---|---|---|
| expense-reconciliation | Expense reconciliation | Monthly | Asks for your statement, matches receipts, flags gaps |
| receipt-filing | Receipt filing | As receipts arrive | Pulls receipts from email into your expense sheet |
| subscription-watch | Subscription watch | Monthly | Renewals, trials ending, and services you don't use |
| bill-reminders | Bill reminders | Monthly | Due dates before they're late |
| invoice-chasers | Invoice chasers | Weekly | Polite reminders drafted for overdue invoices |
| money-review | Money review | Monthly | Spending by category and anything that looks off |
| hours-nudge | Hours nudge | Weekly | A reminder to log billable hours, with this week's tally |

### Research
| Slug | Title | When | Summary |
|---|---|---|---|
| news-digest | News digest | Weekdays | Only the stories that matter to your company and accounts |
| writing-ideas | Writing ideas | Monday | Two topics worth writing about this week |
| reading-picks | Reading picks | Saturday | Articles and books matched to what you're working on |
| competitor-watch | Competitor watch | Monthly | Pricing, launches and key hires at competitors |
| deep-dive | Deep dive | When you need it | A research brief on a person or company before a big conversation |

### Health
| Slug | Title | When | Summary |
|---|---|---|---|
| evening-wind-down | Evening wind-down | Nightly | One reflection or gratitude question |
| mood-check-in | Mood check-in | Daily | A quick rating, with the pattern shown weekly |
| stress-radar | Stress radar | Sunday | Spots a heavy week coming and suggests what to move |
| sleep-guard | Sleep guard | Evenings | Warns when late meetings or early starts will cut into sleep |
| movement-nudge | Movement nudge | On meeting-heavy days | Prompts you to stand or walk between long meetings |
| hydration | Hydration | Daytime | Friendly water reminders |
| pollen-and-air | Pollen & air | Mornings in season | Pollen and air-quality alerts for where you are |
| health-appointments | Health appointments | Monthly | Check-ups and dental visits that are due, booked or not |
