# WorldwideGigs

WorldwideGigs is a global remote jobs board. It lists remote jobs from hiring platforms around the world, with filters for country, pay and category. Every Apply button takes you to the hiring platform to complete the application there.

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
