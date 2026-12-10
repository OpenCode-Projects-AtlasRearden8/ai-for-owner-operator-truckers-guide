# The Owner-Operator Paperwork Field Guide

A free, beginner-friendly manual for owner-operators and small carriers who are tired of managing IFTA fuel records, ELD logs, rate confirmations, and maintenance receipts out of a shoebox.

Written in warm, plain English. Educational only — never legal, tax, or compliance advice. Rules change, so the guide teaches you how to verify the current rules with official sources and when to call a professional.

Created and maintained by **Asdale Dynamics, LLC**.

## What is inside

- **A 15-minute weekly paperwork ritual** that keeps the pile from becoming a weekend.
- **Fuel and IFTA basics**: the two facts the return runs on, what records to keep, and common mistakes.
- **ELD logs and hours**: what the device records, what you still own, and a five-minute daily check.
- **Rate confirmations**: ten questions to ask before you sign, red flags, and how to document a load.
- **AI-assisted trip planning**: safe prompt templates and privacy rules, including what never to paste.
- **Maintenance receipts**: a one-page repair history, preventive schedule, and warranty tips.
- **Verifying FMCSA and state rules**: a five-step habit for checking official sources.
- **Scam-spotting drills**: four practice scenarios plus a 60-second pre-commit checklist.
- **Printable fuel log, maintenance log, quarterly checklist, and scam drills** as static HTML.
- **A plain-English glossary** of paperwork terms.

## Usage

This project has no build step. Everything is Markdown and static HTML. Run the commands below from the project folder.

**Read the manual in your browser as rendered Markdown, or open the files directly in any editor.** To preview the static site locally, run this from the project folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/site/> in your browser. Press `Ctrl+C` in the terminal to stop the server. Serving from the project folder (not from inside `site/`) keeps the links from the HTML pages to the Markdown chapters working.

If you do not have Python, any static file server works. On Node.js you can run:

```bash
npx --yes serve .
```

Then open the same `/site/` URL.

**Print the tools.** Open the site and use your browser's print command (`Ctrl+P` or `Cmd+P`) on these pages:

- `site/printable-fuel-log.html`
- `site/printable-maintenance-log.html`
- `site/quarterly-checklist.html`
- `site/scam-drills.html`

Choose "Save as PDF" for an offline copy you can keep on a phone or tablet.

**Read the Markdown chapters.** Start at [`docs/index.md`](docs/index.md), or jump straight to the chapter you need:

- [`docs/00-introduction.md`](docs/00-introduction.md)
- [`docs/01-weekly-ritual.md`](docs/01-weekly-ritual.md)
- [`docs/02-fuel-and-ifta.md`](docs/02-fuel-and-ifta.md)
- [`docs/03-eld-and-hours.md`](docs/03-eld-and-hours.md)
- [`docs/04-rate-confirmations.md`](docs/04-rate-confirmations.md)
- [`docs/05-ai-trip-planning.md`](docs/05-ai-trip-planning.md)
- [`docs/06-maintenance-receipts.md`](docs/06-maintenance-receipts.md)
- [`docs/07-verifying-rules.md`](docs/07-verifying-rules.md)
- [`docs/08-scam-drills.md`](docs/08-scam-drills.md)
- [`docs/09-quarterly-checklist.md`](docs/09-quarterly-checklist.md)
- [`docs/10-printable-fuel-log.md`](docs/10-printable-fuel-log.md)
- [`docs/11-printable-maintenance-log.md`](docs/11-printable-maintenance-log.md)
- [`docs/12-glossary.md`](docs/12-glossary.md)

## Testing

The project includes offline checks for the quality requirements: README usage commands, the license line, chapter count and word count, local links, and incomplete content.

```bash
npm test
```

The test uses only Node.js built-ins and runs offline with no install step.

## Project layout

```text
.
├── LICENSE
├── README.md
├── STATUS.md
├── idea.md
├── docs/                  # Markdown manual and printable instructions
├── site/                  # Static HTML site and print-ready tools
└── test/                  # Offline quality checks (node --test)
```

## Important disclaimer

This guide is education, not legal or tax advice. Fuel tax, contract, hours-of-service, and employment rules change and vary by jurisdiction. Confirm current requirements with the FMCSA, your base jurisdiction, and a licensed tax professional or transportation attorney. Never rely on this guide as a substitute for professional advice about your specific situation.

## License

Released under the [MIT License](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.
