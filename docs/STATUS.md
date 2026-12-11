# Status: structural-integrity-engineering

Business priorities live in the Google Doc "00 Huston Logic: Source of Truth"; this file is the repo's status.
Rules for keeping it: CLAUDE.md, "Status and source of truth". How sites are built: `docs/PROCESS.md`. Older history:
`docs/history/STATUS-history.md`. Deliberate differences from the template: `docs/SITE-DIFFERENCES.md`.
Updated at the end of the Dec 11 run "Dylan's feedback" (PR #35).

## Current state

- **Repo:** `huston-logic/structural-integrity-engineering`, from the `huston-logic/site-template` GitHub template.
- **Site:** Structural Integrity Engineering (Dylan Gassmann, structural engineer, Colorado), replacing his Wix site at the
  same addresses. Design: option G, "Dusk", unchanged. Pages: `/`, `/services` and its three service pages,
  `/about-us`, `/contact-us`, `/contact-us/thanks` (noindex), `/privacy`, the 404.
- **Caught up to the template (main, 8c49fcd):** every page is a JSON page file built from 20 site blocks; the site
  editor, owner uploads, collections (posts, videos, episodes, testimonials, team), business details, the site notice,
  owner-built forms and download forms, and the Pipeline destination for the contact form are all in the code and all
  **off**. No account, secret, binding or DNS was created.
- **Dylan's feedback (Dec 11, PR #35):** no line drawing on any photo (About and Contact keep theirs on plain dusk); no
  48-hour, two-day or 10-year claim anywhere; Colorado and Alaska on Home, About and Services; new Services photo; the
  footer's three service pages behind a toggle; Dylan's new light logo with no badge, and icons made from it.
- **Kept as this site has it (docs/SITE-DIFFERENCES.md):** the `/contact-us` and two-level `/services/...` addresses; the
  menu (with its Services submenu) in `nav.ts`, so the editor refuses menu changes; the brand (Dusk colors, Manrope,
  the light SVG mark) is fixed and the editor refuses brand changes; the template's example items and `/blog` page are kept but
  archived; the contact form keeps its six fields and its own design.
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
6. Then `npm run check:placeholders`. The archived template examples hold 26 `[[placeholders]]`; delete those files or
   leave them archived (`docs/SITE-DIFFERENCES.md` D12).
7. Still waiting on Dylan: the footer company name ("Structural Integrity Engineering, Inc."); the four condition lines
   on the home page; "we" although he works alone; testimonials and project photos (a sharper portrait); the "Commercial
   design" H1; a privacy meta description. Approve "Sending your note." (screen-reader text in the library form block)
   and "Services pages" (screen-reader name of the footer toggle).
8. The homepage JSON-LD `logo` is now the light mark on a transparent background, which can vanish on a white search
   page. Decide whether it should point at a dark-background version (for example the 180 px apple icon).

**B. Forms (from the forms port).** In Dylan's Sheet: update the Apps Script from `docs/apps-script/contact-sheet.gs`, add
two tabs "Forms" and "Forms preview" with the header row `Received (UTC) | Form | Name | Email | Answers | Mode`, and
deploy a new version of the same web app. Set `TAB_FORMS` and `TAB_FORMS_PREVIEW` only if the tab names differ.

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

**F. Port the template's four improvements:** the template merged them on 2026-12-07 (deterministic screenshots, a
configurable contact path, two-level page addresses, a fixed brand), and its register already lists this site's 2201 to
2203. Port them here (site-template `docs/STATUS.md`, Needs Grant 0).

## For the master

Earlier lines moved to `docs/history/STATUS-history.md` on 2026-12-11; the master has them.

- The site template now has the four improvements Dylan's site needed; next is to port them to Dylan's site.
- Alaska is back: Dylan's site says Colorado and Alaska on Home, About and Services.
- The time claims are gone: no 48-hour reply, two-day quote or 10 years figure anywhere on Dylan's site.
- Line drawings are off the photos on Dylan's site; only About and Contact keep one, on plain background.
- Dylan's site uses his new light logo, with no badge behind it.

## Last run

**Catch up to the template, 2026-11-25 to 26** (process run, one PR per feature area, each merged before the next).
Plan: `docs/superpowers/plans/2026-11-25-catch-up-to-template.md`. Opus planned and reviewed, Sonnet implemented, Haiku read.
Each step copied the template as it was when that feature merged, because the template's main stacks all five features.

- #21 Pages as blocks (template eb7f06c): 8 page files, 20 site blocks, the block library, content and design checks.
- #22 Hosting docs and the Pipeline destination (#27, #28), moved ahead of the editor because the editor builds on it.
- #23 Site editor (603643a), off. New runtime dependency `@cloudflare/workers-oauth-provider` 1.2.4 (exact, 35 days old).
- #24 Uploads and photos (8bbc73b), off.
- #25 Collections, business details and notice (0cb5018), with the brief's "Move content" step; brand stopped (fixed).
- #26 Forms and downloads (8c49fcd) and #34; Dylan's contact form unchanged. CI's `a11y` failed once: a review fix had
  taken the error description off the form block's choice buttons, which the template's test requires; reverted.
- #27 This STATUS.md.
- Gate on every step: pixel-identical screenshots of every page at 390 and 1440 against a build of main (the 404 shot
  separately in step 1); no tolerance used. Reviews once per PR (code, security, accessibility), all findings fixed.
- Judgment calls: steps run in the template's order (brief step 5 became the second PR; step 2 folded into the collections
  PR); screenshots taken with the GPU off so a page compared with itself is identical; the line drawings draw by a
  transition instead of a stroke keyframe (same timing) because `check:design` allows only opacity and transform; the
  library blocks read Dusk through a token map, with dark cards and a dark form panel where the template's light ones
  failed contrast; site blocks stay as they are, so an uploaded photo goes only in the template's photo blocks for now.
- Off-brand on `/blocks` (preview only): the video placeholder fades dark to light; the template's example photos are cool
  blue still lifes; native checkboxes in the form block are grey squares.

| Measure | Result |
|---|---|
| Wall-clock time | about 3 hours 30 minutes (23:28 to about 03:00 Pacific) |
| Commits | 27 (6, 4, 3, 3, 5, 5 on the six ports, 1 here) |
| Time in checks | about 45 minutes, estimated: a cold build, a before and after screenshot gate and a full `npm run check` per port, plus review-fix reruns |
| Time waiting on CI | about 52 minutes: 6 to 7 minutes per PR, 12 minutes on #26 (one `a11y` failure, fixed at its cause) and about 7 on #27 |
## Last run

**Dylan's feedback, 2026-12-11** (site change run, one branch `feat/dylan-feedback`, one PR #35, auto-merge queued).
Plan: `docs/superpowers/plans/2026-12-11-dylan-feedback.md`. Built inline; Haiku mapped the code and wrote the docs.

- Drawings off the photos (home, Services, three service pages), About and Contact trimmed and boxed to fit; home figures
  removed (`figures-and-reasons` takes 0 to 3); every copy change of the brief; Glazing "What we need to start"; Services
  photo (Lucas Kepner, Unsplash); footer toggle (`FooterSubmenu`, new test `tests/a11y/footer.spec.ts`); new logo and icons.
- Checks pass (Lighthouse on 9 pages; the a11y suite in Google Chrome, A5). Reviews and critique: all findings fixed.
- Judgment calls: a `deep` variant for How we work (Services alternates); Glazing's new section shares a deep band with
  the teaser; the open-FAQ a11y scan moved to `/blocks` (every rule on); rebased on main before the first push.

| Measure | Result |
|---|---|
| Wall-clock time | about 40 minutes to the PR (12:40 to 13:16 Pacific), plus the CI wait |
| Commits | 9 (drawings, copy, photo, footer, logo, docs, review fixes, drawing boxes, this file) |
| Time in checks | about 12 minutes: 8 `check:fast` runs (about 30 s each), 3 full checks, 3 builds, Lighthouse (about 4 minutes), the a11y suite twice, the change report (about 2 minutes) |
| Time waiting on CI | not measured when this was written: PR #35's checks started at 13:15; auto-merge merges when all are green |
