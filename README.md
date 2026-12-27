# Open Privacy Cleaner

**[▶ Live demo](https://willh09.github.io/open-privacy-cleaner/)**: a two-minute, step-by-step walkthrough with real screenshots.

People-search sites like Whitepages publish your name, city, age, phone number and relatives for anyone to find. Getting removed means visiting each site and working through its opt-out form by hand. Open Privacy Cleaner is a local dashboard that does the repetitive part for you: enter your details once, then let browser automation fill in each broker's opt-out flow.

![Open Privacy Cleaner dashboard](docs/shots/02-dashboard.png)

## Features

- **100% local and private.** Your profile is saved in your browser's local storage. There's no account, no server copy and no third-party service.
- **One profile, every broker.** Fill in your name, city, state, ZIP, age, phone and email once; the tool reuses it for each site.
- **Check your exposure.** One click builds a search that finds your listings across the supported broker sites.
- **Automated removals.** Start Removal launches a Playwright-controlled browser that opens the broker's real opt-out page and enters your details.
- **Status tracking.** Each broker card shows whether removal is automated, how hard it is and whether it's pending or in progress.
- **Backup and restore.** Export Backup saves your profile as `privacy_profile_backup.json`, so you can repeat removals when brokers re-list you.

## Supported brokers

| Broker | Removal |
| --- | --- |
| Whitepages | Automated |
| FastPeopleSearch | Automated |
| CyberBackgroundChecks | Automated |

More brokers, with manual instructions, are listed in [`data/brokers.json`](data/brokers.json).

## Tech stack

Next.js · React · Playwright · Ant Design · Tailwind CSS · REST API routes

## How it works

1. `app/page.js`: the dashboard. Stores the profile in `localStorage`, builds the exposure search and calls the API.
2. `app/api/brokers/route.js`: returns the list of supported brokers.
3. `app/api/optout/route.js`: receives a broker and profile, launches Chromium with Playwright and walks that broker's opt-out page.

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npx playwright install chromium
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Removals open a visible browser window so you can watch each step and finish anything that needs a human, like a CAPTCHA or an email confirmation.

## Responsible use

Use this tool only to remove **your own** information. Brokers' opt-out pages change often, so automation may need updates, and some steps (email verification, CAPTCHAs) are always left to you.

## About the demo

The [live demo](https://willh09.github.io/open-privacy-cleaner/) lives in [`docs/`](docs/) and is served by GitHub Pages. It uses a fictional persona, and no real search or opt-out request was submitted while capturing it.

---

Built by [Will Hace](https://www.linkedin.com/in/willhace/) · [GitHub @WillH09](https://github.com/WillH09)
