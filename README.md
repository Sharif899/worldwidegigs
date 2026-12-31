# WorldwideGigs

![WorldwideGigs cover](assets/cover.svg)

[![CI status](https://github.com/Sharif899/worldwidegigs/actions/workflows/ci.yml/badge.svg)](https://github.com/Sharif899/worldwidegigs/actions/workflows/ci.yml)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-green.svg)](LICENSE)
[![Live board](https://img.shields.io/badge/live%20board-Vercel-blue.svg)](https://worldwidegigs.vercel.app)

**Verified remote AI and software roles, with country eligibility labelled honestly on every card.**

WorldwideGigs is a checked board of remote AI training, software engineering, data and platform roles. Every card shows pay where the platform states it, country eligibility as the platform states it, the date the listing was checked, and whether the apply link is a referral link or a direct apply link. When a platform does not confirm eligibility, the card says eligibility is not confirmed instead of guessing.

## Try It In One Minute

1. Open the live board at https://worldwidegigs.vercel.app
2. Set the eligibility filter to Nigeria eligible and watch the count change.
3. Open any card and check the pay chip, the eligibility badge, the checked date and the apply link label.
4. Switch the apply link filter between referral link and direct apply to see the disclosure working.
5. Sort by highest pay, then by closing soon.

No account, no sign up and no tracking wall. Applying always happens on the hiring platform itself.

## Proof

| Proof | Verified value |
|---|---|
| Live listings | 321, checked at the 31 December 2026 update |
| Nigeria eligible | 121 |
| Worldwide | 60 |
| Eligibility not confirmed | 134, labelled plainly, never guessed |
| Referral cards | 39 disclosed micro1 referral cards |
| Direct apply cards | 276 with no referral reward |
| Pay stated | 245 of 321 listings |
| Platforms covered | 26 |
| Automated tests | 28 passing, rerun 31 December 2026 |
| Listing validation | 321 listings validated clean on 31 December 2026 |
| Runtime dependencies | None, plain static site |
| Build step | None |

Listing mix by category, counted from `data/jobs.json`:

| Category | Listings |
|---|---|
| AI training | 219 |
| Software engineering | 44 |
| Other | 28 |
| Data | 18 |
| Platform to join | 6 |

Largest platforms on the board at the 31 December 2026 update: OpenTrain AI 80, Begun 47, Turing 45, micro1 39, Mercor 36 and YPAI 35.

## Contents

- [Problem](#problem)
- [Solution](#solution)
- [Features](#features)
- [How It Works](#how-it-works)
- [Architecture](#architecture)
- [Data Flow](#data-flow)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup](#setup)
- [Environment Variables](#environment-variables)
- [Usage Examples](#usage-examples)
- [Security](#security)
- [Testing](#testing)
- [Reviewer Route](#reviewer-route)
- [Roadmap](#roadmap)
- [Limits](#limits)
- [Contributing](#contributing)
- [Licence](#licence)

## Problem

Remote job boards bury the one fact that decides whether applying is worth your time: can someone in your country actually take this role?

A listing that says remote often means remote within one country, one region or one tax jurisdiction. Applicants outside it spend hours on forms, tests and interviews before anyone mentions the restriction. Pay is hidden the same way, referral links are disguised as direct links, and stale listings stay up long after the role closes.

For applicants in Nigeria and similar markets, the cost is not abstract. Every wasted application is data, time and a test slot that could have gone to a role they were actually eligible for.

## Solution

WorldwideGigs puts the deciding facts on the card, checked against the hiring platform before listing.

Eligibility is a first class field with three honest values: Nigeria eligible, worldwide, or eligibility not confirmed. The third value is the point. When the platform does not confirm, the board says so instead of dressing a guess as a fact.

Pay, checked date and apply link type sit on the same card. Referral disclosure is enforced by code: only the one known WorldwideGigs micro1 referral link may be marked as a referral, and validation rejects every other referral parameter. Freshness is enforced by code too, so silence cannot hide an old board.

## Features

### For Applicants

- Search across role title, platform, description, category, eligibility, pay, contract type and hours.
- Filter by platform, with the platform list built from the live data.
- Filter by eligibility: Nigeria eligible, worldwide, or eligibility not confirmed.
- Filter by category: AI training, software engineering, data, platform to join, or other.
- Filter by pay band: 50 dollars an hour or more, 25 to 50, 10 to 25, under 10, salary or monthly, other format, or pay not stated.
- Filter by apply link type: referral link or direct apply.
- Pay stated only toggle, hiding every card where the platform states no pay.
- Sort by newest checked, highest pay, or closing soon.
- Live headline counts for total roles, Nigeria eligible, worldwide and last checked date, computed from the data on every load.
- Every card shows title, platform, pay chip or a plain pay not stated chip, category, link type, description, eligibility badge, hours, contract type, checked date, closing date and notes where present.
- Platform logos where available, with clean initial tiles where no logo exists. 132 listings carry a local logo file.
- Light, responsive page with a clear empty state and a one press filter reset.

### For Trust

- Eligibility wording is shown as the hiring platform states it, with the group badge beside it.
- 39 cards carry the known WorldwideGigs micro1 referral link and may earn WorldwideGigs a reward at no extra cost to the applicant. They are labelled referral link on the card.
- 276 cards are direct apply links with no referral reward, labelled direct apply.
- Checked dates are visible, and listings older than 14 days fail validation.
- Roles can fill or close without notice, so every card sends the applicant to confirm details on the hiring platform before applying.

### For Contributors

- One data file, `data/jobs.json`, holds every listing in a strict schema.
- A validator checks every rule before publication, locally and in continuous integration.
- A scheduled freshness workflow fails when listings go stale.
- Issue templates, a pull request template, a contributing guide, a code of conduct and a security policy are in the repository.

## How It Works

1. A role is checked on the hiring platform: title, pay, eligibility wording, apply link and closing date.
2. The listing is added to `data/jobs.json` with its eligibility group, pay band, link type and checked date.
3. `scripts/validate.py` checks the whole board. Any broken rule fails the run with the listing named.
4. Continuous integration repeats validation, the test suite and a JavaScript syntax check on every push and pull request.
5. The static site deploys on Vercel. The browser fetches `data/jobs.json`, renders the cards and runs search, filters and sorting locally.
6. A weekly freshness workflow revalidates against the real date and fails loudly when the board goes stale.

## Architecture

```mermaid
flowchart LR
  A[Checked roles on hiring platforms] --> B[data jobs json]
  B --> C[Validator scripts validate py]
  C --> D[Continuous integration]
  C --> E[Weekly freshness workflow]
  B --> F[Static board on Vercel]
  F --> G[Search filters sorting in the browser]
  G --> H[Apply on the hiring platform]
```

There is no server code, no database and no account system. The data file is the product, the validator is the gate, and the page is a thin honest renderer.

## Data Flow

```mermaid
sequenceDiagram
  participant E as Editor or contributor
  participant D as data jobs json
  participant V as Validator
  participant CI as GitHub Actions
  participant B as Browser
  participant P as Hiring platform
  E->>D: Add or refresh a checked listing
  E->>V: Run validation locally
  V-->>E: Pass, or named errors per listing
  E->>CI: Push or open a pull request
  CI->>V: Validate as of last updated date
  CI->>CI: Run 28 tests and syntax check
  B->>D: Fetch listings on page load
  B->>B: Render cards, compute counts, apply filters
  B->>P: Applicant applies on the platform
```

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Page | Plain HTML in `index.html` | The board must load fast and work anywhere static files are served |
| Styling | Plain CSS in `styles.css` | Light theme, responsive cards, no framework weight |
| Logic | Vanilla JavaScript in `app.js` | Search, filters and sorting over 321 listings need no framework |
| Data | JSON in `data/jobs.json` | One reviewable file; every change is a visible diff |
| Validation | Python 3 standard library in `scripts/validate.py` | Zero install checks that run the same locally and in CI |
| Tests | Python unittest plus a Node search test | Data rules and page wiring covered without dependencies |
| Hosting | Vercel static deployment | Free tier, instant rollback, custom domain ready |
| Automation | GitHub Actions CI and freshness workflows | Every push checked; stale boards fail on schedule |

## Project Structure

```text
worldwidegigs/
  index.html              page shell, filters, headline counts
  styles.css              all styling, light theme
  app.js                  rendering, search, filters, sorting, escaping
  data/jobs.json          every listing, with last updated date
  assets/cover.svg        README cover artwork
  assets/logos/           local platform logos, checked for safety
  scripts/validate.py     listing quality gate
  tests/                  validation tests, site tests, search test
  .github/workflows/      ci.yml and freshness.yml
  .github/ISSUE_TEMPLATE/ issue forms for contributors
  CONTRIBUTING.md         listing quality and pull request standards
  CODE_OF_CONDUCT.md      community standards
  SECURITY.md             private vulnerability reporting
  CHANGELOG.md            release notes
```

## Setup

No install and no build. Clone and serve the folder over HTTP:

```bash
git clone https://github.com/Sharif899/worldwidegigs
cd worldwidegigs
python3 -m http.server
```

Open the printed local address and the board loads from `data/jobs.json`. Serving over HTTP matters because the page fetches the data file; opening the HTML file directly will not load listings in most browsers.

Validate the board and run the checks exactly as CI does:

```bash
python3 scripts/validate.py
python3 -m unittest discover -s tests -v
node --check app.js
```

Deployment is a static deploy on Vercel. Point a custom domain at the deployment when ready; no server configuration is needed.

## Environment Variables

None. The site is fully static, the validator uses only the Python standard library, and there are no keys, tokens or secrets anywhere in the project. The validator accepts one optional command line flag, `--as-of`, to check freshness as of a fixed date, which keeps CI stable for code changes while the scheduled freshness workflow still checks against the real date.

## Usage Examples

Find Nigeria eligible roles paying 50 dollars an hour or more: set eligibility to Nigeria eligible, set pay to 50 dollars an hour or more, and sort by highest pay.

Find roles with no referral involved: set apply link to direct apply. Every card shown is a direct platform link.

Audit the referral disclosure yourself: set apply link to referral link. The 39 cards shown are the disclosed micro1 cards, each labelled on the card.

Add a listing by appending one object to the listings array in `data/jobs.json`. Required fields are title, platform, pay type, category, apply URL, description, eligibility, eligibility group, pay band, link type and checked date. Optional fields are pay, hours, contract type, logo, closing date and note. A real listing shape:

```json
{
  "title": "Social Media Marketer, AI Training Contributor",
  "platform": "YPAI",
  "pay": "$48 to $100 per hour typical project pay",
  "pay_type": "hourly",
  "category": "AI training",
  "apply_url": "https://freelancer.ypai.ai/jobs/openings/social-media-marketer-ai-training-middle-east-africa",
  "description": "Judge AI made posts, captions and campaign visuals for platform fit, brand voice and hook, rate generated content against a brief, and write model posts and content plans. Professional social media marketing or brand content experience expected.",
  "eligibility": "Nigeria eligible under Western Africa on the official listing",
  "eligibility_group": "nigeria",
  "pay_band": "band_50_plus",
  "link_type": "direct",
  "hours": "Freelance, project based",
  "contract_type": "Contractor",
  "logo": null,
  "checked_date": "2026-12-31",
  "closing_date": null,
  "note": "Applications open on the official YPAI listing, verified 30 Dec 2026. Pay is typical project pay stated on the listing."
}
```

Then run the validator. It prints the listing count and date when the board is clean:

```text
OK 321 listings validated as of 2026-12-31
```

## Security

Only implemented controls are listed.

- Listing text is escaped before rendering, so a title or description cannot inject markup into the page.
- Apply links must be HTTPS in the renderer and in the validator. Links carrying credentials, whitespace or control characters are rejected.
- Logos must be local files under `assets/logos`. Paths that escape that folder are rejected, missing files are rejected, and SVG logos containing script, event handlers or external references are rejected.
- Referral ownership is enforced by code. Only the known WorldwideGigs micro1 referral link may be marked referral, on the micro1 platform only. Direct listings carrying any referral parameter, in the query or the fragment, fail validation.
- Duplicate apply links are rejected after normalising host case, trailing slash and query order.
- Aggregator links are blocked by host rule, so applicants always land on the hiring platform.
- Unknown fields are rejected, so the schema cannot quietly grow unreviewed data.
- Visible copy is checked for dash characters, keeping card text in the house style.
- There are no accounts, no cookies set by the site code, no forms collecting personal data and no secrets to leak.
- Report vulnerabilities privately under [SECURITY.md](SECURITY.md), never in a public issue.

## Testing

```bash
python3 scripts/validate.py
python3 -m unittest discover -s tests -v
node --check app.js
```

Rerun on 31 December 2026: **28 tests passing**, the validator reported 321 listings validated clean, and the JavaScript syntax check passed.

The suite covers referral ownership, duplicate links, stale listings, future checked dates, closing dates, unsafe links, logo paths and unsafe SVG artwork, page wiring, script escaping and contributor files. The validator additionally checks required fields, HTTPS apply links, pay presence against pay band, eligibility groups, categories, pay types and link types on every run.

Continuous integration runs validation as of the data file last updated date, the full test suite and the syntax check on every push and pull request. The freshness workflow runs every Monday and on demand, validating against the real date so a stale board fails in public.

## Reviewer Route

Two minutes:

1. Open https://worldwidegigs.vercel.app and filter to Nigeria eligible roles.
2. Open any card and check pay, eligibility, checked date and apply link type.
3. Filter apply link to referral link and confirm only labelled micro1 cards appear.
4. Clone the repository and run the validator and test suite. Both must pass clean.
5. Try adding a second referral link in a pull request. Validation rejects it.

## Roadmap

- Keep the board fresh on the checked update rhythm; freshness failures are fixed by rechecking, never by relaxing the rule.
- Confirm eligibility on more of the 134 not confirmed listings as platforms publish clearer wording, moving cards only on platform evidence.
- Add local logos for platforms still using initial tiles, through the same safety checks.
- Point the custom domain at the deployment when ready.

## Limits

- Eligibility is only as good as the hiring platform wording. 134 listings are honestly marked not confirmed because the platform does not confirm Nigeria or worldwide eligibility.
- Roles can fill or close without notice between checks. Confirm details on the hiring platform before applying.
- Pay is shown as the platform states it. Typical project pay is not a guarantee of hours or earnings.
- The board is curated by hand, so coverage is deep on checked platforms rather than exhaustive across the whole market.
- Applying, testing and payment all happen on the hiring platform. WorldwideGigs never handles applications or money.

## Contributing

Start with an issue labelled `good first issue` or `help wanted` at https://github.com/Sharif899/worldwidegigs/issues, then read [CONTRIBUTING.md](CONTRIBUTING.md) for listing quality, test and pull request standards. Please follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) and report vulnerabilities privately under [SECURITY.md](SECURITY.md). Merged contributors are credited in release notes.

A listing contribution must name the platform page where eligibility and pay were checked. Guessed eligibility will not be merged; mark it not confirmed instead.

## Licence

MIT. See [LICENSE](LICENSE).

## Star And Help Keep Listings Honest

WorldwideGigs lists 321 live AI and software roles with Nigeria eligible, worldwide and eligibility not confirmed labels shown plainly. If it saved you time, star the repository. If you spot a wrong eligibility label, open an issue with the employer line that proves the correct label. Honest labels are the product.
