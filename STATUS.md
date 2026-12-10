# STATUS

## What was built

A free, beginner-friendly manual and printable toolkit for owner-operators and small carriers: **The Owner-Operator Paperwork Field Guide**.

- `idea.md` — problem statement and build verdict.
- `docs/` — 14 Markdown files (index plus 13 chapters), about 13,900 words, covering the weekly paperwork ritual, fuel and IFTA, ELD logs, rate confirmations, AI trip planning, maintenance receipts, verifying FMCSA/state rules, scam drills, quarterly checklists, printable log instructions, and a glossary.
- `site/` — static HTML site with no build step: landing page, printable fuel log, printable maintenance log, quarterly checklist, scam-spotting drills, and print styles.
- `test/quality.test.mjs` — offline quality checks using only Node.js built-ins.
- `README.md`, `MIT LICENSE`, `package.json`.

Educational only. The guide repeatedly says it is not legal or tax advice and points readers to official sources and licensed professionals.

## How to run it

Read the Markdown starting at `docs/index.md`.

Preview the static site from the project folder:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/site/>.

Run the checks:

```bash
npm test
```

The test runner is `node --test` and needs no package installation or network access.

## Verification results

- `npm test`: **10 tests passed, 0 failed** (offline).
- Word count: **13,970 words** across `docs/` (requirement was 3,000+).
- Local Markdown links: all resolve.
- Local HTML `href`/`src` links: all resolve.
- Served-site check from project root: `/site/index.html`, all four print tools, `style.css`, and linked `/docs/*.md` pages returned HTTP 200.
- Required LICENSE line present exactly: `Copyright (c) 2026 Asdale Dynamics, LLC`.
- README has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC.
- No `.github/workflows` files, no secrets, no TODO/stub content in published files.

## Known gaps

- The HTML pages link to the Markdown chapters as source files. Browsers display Markdown as plain text rather than rendering it. This keeps the project dependency-free; a future version could add a small renderer.
- The guide does not include live tax rates, jurisdiction-specific forms, or automatic rule checks. It teaches how to verify current rules instead.
- Printable pages are browser-print HTML; no prebuilt PDFs are included.
- No images or screenshots are included, which keeps the project local-first and small.
- This is education, not legal, tax, or compliance advice. Readers must confirm current requirements with their base jurisdiction and a licensed professional.
