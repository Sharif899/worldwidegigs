# WorldwideGigs

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

WorldwideGigs is a global remote jobs board. It lists remote jobs from hiring platforms around the world, with filters for country, pay and category. Every Apply button takes you to the hiring platform to complete the application there.

**Live: [worldwidegigs.vercel.app](https://worldwidegigs.vercel.app)** — 34 remote listings, searchable and filterable.

## What it lists

Remote roles from platforms including Mercor, micro1, Turing, Rise Data Labs, Braintrust, Wellfound and more. Each listing shows the title, platform, pay, category, eligibility and closing date, and links straight to the hiring platform's own apply page. No aggregator middlemen: every link goes to the platform itself.

Some apply links may earn the site a referral reward, and the page says so.

## Run it

This is a plain static site with no build step and no frameworks. Serve the folder over HTTP and open index.html, for example:

```text
python3 -m http.server
```

## How it is built

- `index.html` is the page.
- `styles.css` is all of the styling.
- `app.js` renders the listings and runs search and filters.
- `data/jobs.json` holds every listing: title, platform, pay, category, eligibility, closing date, apply link and logo.
- `assets/logos/` holds each hiring platform logo as a local file, so the site works anywhere with no outside requests.

## Listings

Listings are checked and updated regularly. Some apply links may earn the site a referral reward, and the page says so.

## Deploy

The site deploys as a static site, for example on Vercel. Point the worldwidegigs.com domain at the deployment when ready.

---

## 📄 License

MIT — see [LICENSE](LICENSE).
