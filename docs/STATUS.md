# Status: structural-integrity-engineering

Business priorities live in the Google Doc "00 Huston Logic: Source of Truth"; this file is the repo's status.
Rules for keeping it: CLAUDE.md, "Status and source of truth". How sites are built: `docs/PROCESS.md`. Older history:
`docs/history/STATUS-history.md`. Deliberate differences from the template: `docs/SITE-DIFFERENCES.md`.
Updated at the end of the logo-blue run, 15 December.

## Current state

- **Repo:** `huston-logic/structural-integrity-engineering`, from the `huston-logic/site-template` GitHub template.
- **Site:** Structural Integrity Engineering (Dylan Gassmann, structural engineer, Colorado), replacing his Wix site at the
  same addresses. Design: option G, "Dusk", now in the blue of Dylan's earlier logo (was teal; 15 December). Pages: `/`, `/services` and its three service pages,
  `/about-us`, `/contact-us`, `/contact-us/thanks` (noindex), `/privacy`, the 404.
- **Caught up to the template (main at its PR #83, Edit mode builds 1 to 9):** every page is a JSON page file built from 20 site blocks;
  the site editor, owner uploads, collections, business details, the site notice, owner-built forms, the catalog, gift cards (Stripe
  and PayPal), booking, ad tracking and every Edit mode build (tap to edit, the ask box, try-it mode, the tile sheet, looks, the
  Business tile, easy sign-in) are in the code and all **off** (`docs/SITE-DIFFERENCES.md`, D15). The four improvements that came from
  this site are now the template's own settings here: `contact.pagePath` `"/contact-us"`, `fixedBrand` `true` (this site's own
  `palette.css`, `fonts.ts` and logo), two-level page files and software-rendered screenshots. Every page is pixel-identical to
  `main` at 390 and 1440 wide (the one markup change: `height="959"` on one photo, D10). No account, secret, binding or DNS was created.
- **Dylan's feedback (Dec 11, PR #35):** no line drawing on any photo (About and Contact keep theirs on plain dusk); no
  48-hour, two-day or 10-year claim anywhere; Colorado and Alaska on Home, About and Services; new Services photo; the
  footer's three service pages behind a toggle; Dylan's new light logo with no badge, and icons made from it.
- **Kept as this site has it (docs/SITE-DIFFERENCES.md):** the `/contact-us` and two-level `/services/...` addresses; the
  menu (with its Services submenu) in `nav.ts`, so the editor refuses menu changes; the brand (Dusk colors, Manrope,
  the light SVG mark) is fixed (`fixedBrand`) and the editor refuses brand changes; the template's example items and `/blog` page are kept but
  archived; the contact form keeps its six fields and its own design.
- **Owner home, guide and note (14 December):** the template's owner home (four tiles, read-only Connections), handoff guide and
  monthly note are ported and off with the editor (D18). `src/content/handoff.json`: Standard, fee "No charge". The guide says Huston
  Logic changes the brand and the menu. Nothing new is built for visitors.
- **Live:** nothing yet (production is the workers.dev link from the first Cloudflare build).

## Needs Grant

In order. Site names filled in; values that need an account stay with you.

**A. Before launch (still open)**
1. Ask Dylan to read the privacy page (`src/content/pages/privacy.json`) and to approve the site-voice copy (form
   messages, the auto-reply's "Hello," and "Talk soon,", the 404, the page titles). Decide on Cloudflare Web Analytics.
2. Copy the Dec 11 changes into the Claude Doc copy deck (the local export `incoming/sie-site-assets/copy-deck.md` has
   them; PR #35 has the before and after table). Get Dylan's OK on the five lines under "For Dylan's OK" in PR #35.
   Dylan's phone is a (907) number: keep it or give a Colorado one (`src/content/business.json`).
3. Turnstile site key (`contact.turnstileSiteKey`) and secret; Resend account, domain and `RESEND_API_KEY`; the Google
   Sheet and Apps Script web app with `SHEET_WEBHOOK_URL` and `SHEET_WEBHOOK_SECRET` (`docs/SECRETS.md`); DNS.
4. Two Manrope TTFs for the OG image (`src/assets/og`, `src/app/og.png/route.tsx`).
5. `npx playwright install chromium` (approval) to run `npm run test:a11y` locally as CI does.
6. Then `npm run check:placeholders` (27 items today: the archived template examples hold 26 `[[placeholders]]`, plus the Turnstile
   key; the same 27 as before this port). Delete those files or leave them archived (`docs/SITE-DIFFERENCES.md` D12).
7. Still waiting on Dylan: the footer company name ("Structural Integrity Engineering, Inc."); the four condition lines
   on the home page; "we" although he works alone; testimonials and project photos (a sharper portrait); the "Commercial
   design" H1; a privacy meta description. Approve "Sending your note." (screen-reader text in the library form block)
   and "Services pages" (screen-reader name of the footer toggle).
8. The homepage JSON-LD `logo` is now the light mark on a transparent background, which can vanish on a white search
   page. Decide whether it should point at a dark-background version (for example the 180 px apple icon).

**B. Forms (from the forms port).** In Dylan's Sheet: update the Apps Script from `docs/apps-script/contact-sheet.gs`, add
two tabs "Forms" and "Forms preview" with the header row `Received (UTC) | Form | Name | Email | Answers | Mode | Came from | Campaign | Click ID | First seen (UTC) | Days to note`
(the last five hold "Not known" until lead-source capture is on, item G.2), and deploy a new version of the same web app. The contact
tab keeps its 8 columns. Set `TAB_FORMS` and `TAB_FORMS_PREVIEW` only if the tab names differ.

**C. Turn the editor on (docs/EDITING.md steps a to g), after launch on the live domain**
- a. GitHub App in the `huston-logic` org: name `Structural Integrity Engineering editor`, homepage
  `https://structural-integrity-engineering.com`, webhook off; Contents, Pull requests, Issues read and write; Checks and
  Metadata read-only; nothing else; installable on this account only; install on `structural-integrity-engineering` only.
  Note the App ID, the installation id and the bot login (`<app-slug>[bot]`).
- b. `npx wrangler secret put GITHUB_APP_PRIVATE_KEY < path/to/key.pem` (production only), then delete the `.pem`.
- c. `npx wrangler kv namespace create OAUTH_KV` and `npx wrangler kv namespace create EDITOR_KV`; note both ids.
- d. Cloudflare Access: self-hosted app `Structural Integrity Engineering owner`, domain
  `structural-integrity-engineering.com`, path `owner`, One-time PIN, one Allow policy listing only the owner emails (Dylan's
  sign-in address: confirm which one). Note the AUD tag and the team name. Do not protect `/mcp`, `/oauth`, `/.well-known`.
- Before e: the "Protect main" ruleset with its four required checks, and **Allow auto-merge** on (step f).
- e. In `site.config.ts` `editor`: `ownerEmails`, `access.teamDomain` and `access.aud`, `github.appId`,
  `github.installationId`, `github.botLogin` (`github.owner` "huston-logic" and `github.repo` are already set),
  `workersSubdomain`, `kv.oauth` and `kv.editor`; `rateLimitId` is already "2203" (reserved in `docs/HOSTING.md` and in
  the template's register); `enabled: true` last. Run `npm run sync:config`, commit, PR, merge.
- f. Repo settings: Allow auto-merge on; create the label `owner-request`; Watch, All activity.
- g. Test on the live domain: sign in at `https://structural-integrity-engineering.com/owner`; connect Claude with the custom
  connector `https://structural-integrity-engineering.com/mcp`; ask for one heading change, say yes, ask "is it live yet?"
  until `live` and check `/site-version.json` names the merge commit; ask for a preview of one change; "undo that"; check
  `https://structural-integrity-engineering.com/blocks` is a 404. Note the yes-to-live time.

**D. Turn uploads on (docs/EDITING.md steps h to l), after C.** Bucket `structural-integrity-engineering-uploads`, private,
31-day inbox expiry; then `editor.uploads` in `site.config.ts`. The full steps with this site's names are in
`docs/history/STATUS-history.md` ("Needs Grant D, moved 2026-12-11").

**E. Content fast lane (`docs/proposals/content-fast-lane.md`, proposal, not in force)**
1. Read the three proposed files (`docs/proposals/content-fast-lane-files/`, rebased onto this site) and the rule;
   approve or reject.
2. Make `change-scope` a required check the CLAUDE.md way: 5 clean runs (it already runs on every PR), then a proof PR
   "PROOF - DO NOT MERGE: change-scope", closed with `gh pr close --delete-branch`.
3. Ruleset first: add `change-scope` to "Protect main". Then copy `ci.yml.proposed` to `.github/workflows/ci.yml`,
   `lighthouserc.cjs.proposed` to `lighthouserc.cjs` and `site.a11y.spec.ts.proposed` to `tests/a11y/site.a11y.spec.ts` in
   your own terminal, and run the checks.
4. Watch the first content-only PR: `a11y` and `lighthouse` should name only the touched pages.

**F. Done, 2026-12-13:** the four improvements, rule 19 and the search checks are ported (docs/SITE-DIFFERENCES.md). After launch run
`npm run check:search -- structural-integrity-engineering.com` (robots.txt, sitemap, one canonical tag per page, Organization data).
Set `listings` in `src/content/business.json` only if Dylan has a Google or other business listing (`staffedLocation` stays `false`:
no storefront).

**G. Decisions from the port (yours).**
1. Whether to keep `height="959"` on `/images/chalet-snow-640.jpg` (it was declared 960 but the file is 959; nothing on the page moves).
2. Lead-source capture (the template's first-party `hl_src` cookie for ad clicks) is left out of this site's page layout and contact form;
   turning it on needs the privacy page words first (D15). Ad tags, payments, booking, the catalog and Edit mode stay off until Dylan asks.
3. Resolved 14 December (build 10 port): the six menu tests no longer skip; with `fixedMenu: true` they check that this site refuses a menu change (D7).
4. Resolved 14 December: the `a11y` job is green (689 passed, 0 failed, 7.3 minutes in CI). The template's library blocks are drawn on Dusk through this site's
   `palette.css` mapping of the template's 13 colors (every checked contrast pair passes; `/blocks` and `/blocks/dark` scanned), and every site block is marked
   for Edit mode (D3, D4, D11, D16, D17). Copy to approve: the section picker's name for `how-we-work` is now "How we work" (was "Numbered steps", which
   duplicated the library's `steps`), plus the template's build 10 words (its PRs #86 to #93).
5. The suite's time: 7.3 of 13 minutes in CI. If it nears the cap, the template's three-shard workflow is the fix (owner-only;
   `docs/proposals/` in the template, `a11y-shards/ci.yml.proposed`).

6. Owner home, guide and note (D18): the guide (15 pages) and the November note are on a private page for you (link in the run
   summary). Before handing over: switch on the editor (section C), rebuild the guide with `npm run handoff:guide -- --shots`
   (it says "not switched on yet" in three places until then), and walk it with Dylan. Copy to approve: the guide's words for an
   engineering firm (the big-ask example is booking), the plan section's "No charge" with the plan's lines, and Dylan's "we" vs the
   guide's "you". His photos are not image fields, so the guide tells him to send photos to Huston Logic even with uploads on.

## For the master

Earlier lines moved to `docs/history/STATUS-history.md` on 2026-12-11; the master has them.

- Dylan's site moved from teal to the blue of his earlier logo, at his request.
- Dylan's site has the owner home, the handoff guide and the monthly note, off until its editor is on; his plan is Standard with no charge.
- Dylan's site is caught up with the template through Edit mode build 10, and its accessibility check is green; the four improvements from his site are now the template's own settings there. Everything new is switched off and no page changed.
- Alaska is back: Dylan's site says Colorado and Alaska on Home, About and Services.
- The time claims are gone: no 48-hour reply, two-day quote or 10 years figure anywhere on Dylan's site.
- Line drawings are off the photos on Dylan's site; only About and Contact keep one, on plain background.
- Dylan's site uses his new light logo, with no badge behind it.

## Last run

**Logo blue, 15 December** (site change run, branch `feat/logo-blue`, one PR). Sonnet inline; Haiku-class reads not needed.

- **Change:** the Dusk colors moved from teal to the blue of Dylan's earlier logo (chosen Dec 14 from a side-by-side demo): dusk `#274861`,
  dusk-deep `#1F3C51`, night `#152838`, snow `#EEF3F7`, mist `#C4D4E1`, rule `#4A7590`; amber and error unchanged. Palette, `site.config.ts`,
  email colors, icon and apple icon, one test's expected values, STYLE-GUIDE §2 and SITE-DIFFERENCES D11 updated; no old value is left.
- **Proof:** `npm run check`; `test:a11y` 726 passed, 0 failed (86 skipped by design); every page 390 and 1440 wide has the same height
  before and after (color only); hero fade and contact band blend into the blue. review-code and review-a11y: nothing flagged.

| Measure | Result |
|---|---|
| Wall-clock time | about 45 minutes (estimate) |
| Commits | 1 plus this STATUS commit |
| Time in checks | about 12 minutes (full check, a11y 8.2, screenshots) |
| Time waiting on CI | see the PR |
