# Status history: structural-integrity-engineering

Older parts of `docs/STATUS.md`, moved here unchanged by the 2026-11-24 "Port the website process" run. The live file keeps
only the current state, Needs Grant, For the master and the last run.

## For the master, as of the Nov 25-26 "Catch up to the template" run (moved here unchanged on 2026-12-11)

- Dylan's site now has the template's site editor, uploads, collections and forms in its code, all switched off.
- Dylan's brand (Dusk colors, Manrope, his SVG logo) cannot be changed by chat; it stays a Huston Logic change.
- Dylan's menu cannot be changed by chat; it stays a Huston Logic change.
- The template's example blog, posts, testimonials and team are kept but archived on Dylan's site.
- Owner chat editing for Dylan waits on launch and the GitHub App, Access and Cloudflare setup.
- The site template needs four improvements that Dylan's site needed: deterministic screenshots, a configurable contact
  path, two-level page addresses and a fixed-brand option.
- This repo follows the site template's docs/PROCESS.md as of its main (8c49fcd).

## Last run of the Nov 25-26 "Catch up to the template" run (moved here unchanged on 2026-12-11)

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

## Needs Grant D, moved 2026-12-11 (unchanged; still open)

**D. Turn uploads on (docs/EDITING.md steps h to l), after C**
- h. `npx wrangler r2 bucket create structural-integrity-engineering-uploads` (private; no public access or domain).
- i. `npx wrangler r2 bucket lifecycle add structural-integrity-engineering-uploads expire-inbox --expire-days 31`.
- j. In the Cloudflare dashboard, check Images is available on the account (Free plan is enough).
- k. In `site.config.ts` `editor.uploads`: `bucket: "structural-integrity-engineering-uploads"`, then `enabled: true`.
  `npm run sync:config`, commit, PR, merge.
- l. From a phone at `/owner`: upload a portrait iPhone HEIC (upright thumbnail), a PDF (downloads from the page that uses
  it; check its `/files/...` headers say attachment on the live site), a video (refused, pointing to YouTube or Vimeo),
  then ask for a gallery with the photos and check they are upright.
- Known limit: Dylan's own sections find photos in `src/content/photos.ts`, so an uploaded photo can go only in the
  template's photo blocks for now (D10). Making the site blocks take uploads is a Huston Logic build.

## Changelog

- 2026-11-23: repo made from site-template; `docs/PLAN.md` and this file reset for the site build.
- 2026-11-23/24: autonomous run. PRs #2 (client config), #3 (booking link and LinkedIn may be "none"), #4 (design
  system), #5 (photos), #6 (home page), #7 (routes), #8 (/services), #9 (service pages), #10 (about), #11 (contact),
  #12 (SEO and finish), #13 (gzip in `scripts/preview.mjs`, approved by Grant, opened by the main session), #14
  (visual polish). This PR closes the run.

## Open items as of the end of the Nov 23-24 autonomous run

- **Open:** Dependabot PR #1 only (Grant is handling it).
- Needs Grant item 9: Dependabot PR #1.

## Last run of the 2026-11-24 "Port the website process" run (moved here unchanged by "Feedback round 1")

**Port the website process, 2026-11-24** (process run, one branch, one PR: #17, `chore/port-website-process`). Brought
this repo in line with the site template at `99e5378`. Site content, copy, photos and `site.config.ts` untouched.

- Added `scripts/check-process.mjs`, its 12 tests and `scripts/process-rules.json` (flag `false` until the owner
  batch). `package.json` has `check:process` and `check:fast`; `check` is `check:fast` then `build`, with every step the
  old `check` had.
- `lighthouserc.cjs`: `numberOfRuns` 5 to 3 (approved by Grant). No threshold or assertion touched.
- `docs/PROCESS.md` and `docs/LAUNCH-CHECKLIST.md` copied from the template (PROCESS.md with this repo's own timings);
  `docs/pipeline/README.md` got one line; `CLAUDE.md` has the template's "Autonomous runs" and the `check:fast` per
  commit rule; this file was cut to its four parts and the older changelog moved to `docs/history/STATUS-history.md`.
- Owner-only files: the template's version of 7 files is ready as `.proposed` files with one batch script (Needs Grant
  item 9). This repo has no hook or settings change that the template lacks, so nothing needs to be kept back.
- Review: review-code and review-security once on the whole branch. review-a11y and the design critique were skipped:
  no site file changed.
- Judgment calls: the `.proposed` files and the batch script are in the scratchpad (CLAUDE.md), not in the repo. The old
  Needs Grant item for Dependabot PR #1 was dropped because the PR is closed. CLAUDE.md also says agents read
  `docs/pipeline/` only for hooks, CI or deploy tasks (PROCESS.md rule 9 says it belongs there; the template's
  CLAUDE.md lacks the line, so port it to the template if you agree).

| Measure | Result |
|---|---|
| Wall-clock time | about 15 minutes |
| Commits | 4 |
| Time in checks | about 2.5 minutes (estimate: the before and after timing runs, the pre-commit hook runs and the final check) |
| Time waiting on CI | not waited on; auto-merge is queued behind the required checks |

| `npm run check` step | Before | After |
|---|---|---|
| `check:config` | 0.2 s | 0.2 s |
| `check:process` (new) | | 0.1 s |
| `lint` | 3.1 s | 2.6 s |
| `typecheck` | 2.0 s | 1.2 s |
| `test:worker` | 0.4 s | 0.3 s |
| `test:scripts` | 4.8 s | 4.8 s |
| `build` | 5.6 s | 4.4 s |
| `npm run check:fast` as one command | | 10.7 s |
| `npm run check` as one command | 16.1 s | 14.1 s |

Single runs vary by a few seconds.

## Moved from STATUS.md at the end of the "Catch up to the template" run (2026-11-26), unchanged

## Needs Grant

In order:

1. Review the preview and the PR description (every copy change is listed before and after). Merge when happy.
2. Ask Dylan to read the new privacy page (`src/content/privacy.ts`), mainly "How long we keep it" and "Your choices and
   rights", and the naming of Huston Logic as host. Decide whether Cloudflare Web Analytics is switched on in the
   dashboard (the page says Cloudflare "may count visits without cookies"; nothing in the code loads it).
3. Approve the site-voice copy in the PR: the form error messages, the automatic reply's greeting ("Hello,") and sign-off
   ("Talk soon,"), and the 404 message. Also the new page titles (Engineering services, Residential design, About Dylan
   Gassmann).
4. Update the Claude Doc "Structural Integrity Engineering: site copy deck" with the Alaska changes (the PR lists them);
   the local deck is already edited. Dylan's phone number is a (907) number: keep it or give a Colorado number.
5. Check that the "Protect main" ruleset and "Allow auto-merge" are on for this repo
   (`docs/ruleset-protect-main.json`, `docs/pipeline/client-onboarding-checklist.md`).
6. Cloudflare: the rate limiter ids changed to 2201 and 2202 in `wrangler.jsonc`; nothing to do unless another Worker in
   the account already uses them. Connect or confirm Workers Builds settings (README, "Deploy to Cloudflare Workers").
7. Cloudflare Turnstile: create the site key and secret; put the site key in `site.config.ts` (`turnstileSiteKey`,
   currently `null`) and the secret as a Worker secret.
8. Resend: account, domain and `RESEND_API_KEY` (Worker secret). Email DNS for `structural-integrity-engineering.com`.
9. The Google Sheet and the Apps Script web app (`docs/apps-script/contact-sheet.gs`); set `SHEET_WEBHOOK_URL` and
   `SHEET_WEBHOOK_SECRET` (`docs/SECRETS.md`). The Sheet header row is: Received (UTC), First name, Last name, Email,
   Phone, Project city and state, Project scope, Mode.
10. DNS for the domain.
11. Open Manrope files for the OG image: add two Manrope TTFs (Regular and SemiBold) to `src/assets/og` and change the
    font names in `src/app/og.png/route.tsx` (the OG card still uses Outfit TTFs).
12. Playwright's Chromium (build 1255) is not installed on this Mac (an older one is). The local accessibility run used
    the installed Google Chrome. To run `npm run test:a11y` as CI does: `npx playwright install chromium` (approval).
13. Then `npm run check:placeholders` (the privacy page and the 404 no longer hold placeholders).
14. Owner batch for the fast hooks (process, about 5 minutes; do it after the process-port PR has merged):
    1. In your own terminal run `bash /private/tmp/claude-501/-Users-granthuston--claude-spares-spare-XsjcpE/48d0597f-3108-4fd2-ac84-228966b56113/scratchpad/owner-batch/owner-batch.sh`.
       It makes `chore/owner-fast-hooks` from an updated `main`, copies the template's `scout` and `docs-writer`
       agents, `precommit-check.mjs` (fast), `prepush-check.mjs` (full check before push and PR), `selftest.mjs`, the
       hooks README and `settings.json` into `.claude/`, sets `precommitHookFastOnly` to `true`, then runs the hook
       selftest (last line must say `All 132 passed`), `npm run check:process` (must say all 7 rules passed) and
       `npm run check`. It commits nothing.
    2. If it all passes: `git add .claude scripts/process-rules.json`, commit, `git push -u origin chore/owner-fast-hooks`,
       `gh pr create --fill`, then `gh pr merge <number> --auto --squash`.
    3. If the scratchpad was cleared by a reboot, re-clone `huston-logic/site-template` and ask Claude to rebuild the
       batch; no hook or settings change in this repo is missing from the template, so nothing is lost.

Still waiting on Dylan (not changed this round):

- Company name in the footer ("Structural Integrity Engineering, Inc." used).
- The 48-hour and 10-year claims; the engineering terms in the four condition lines on the home page.
- The Residential and Commercial question sets are not in the deck, so the /services accordion ships with the glazing
  set only (heading now "Glazing questions").
- The deck uses "we" although Dylan works alone.
- Testimonials and real project photos (the portrait comes from the Wix site; ask Dylan for a sharper one).
- The low-rise commercial page H1 is the deck's "Commercial design".
- The privacy page meta description is the footer line (the deck has none).

## For the master

- Dylan is focusing on Colorado: the site no longer markets Alaska; his Alaska licence is mentioned once, on About.
- The site now has Dylan's logo, tab icon and a privacy page that states only what the site does.
- Each inner page has one line drawing in the home hero's style; the style guide's "other pages have none" changed.
- To bring back to site-template: the Next 16 `data-scroll-behavior="smooth"` fix and its test; `PageDrawing`.
- This repo follows the site template's docs/PROCESS.md.

## Last run

**Feedback round 1, 2026-11-24** (site change run, one branch, one PR: `feat/feedback-round-1`). Grant's brief, nine
items, built inline on Sonnet with a Haiku scout. Plan: `docs/superpowers/plans/2026-11-24-feedback-round-1.md`.

- Logo on a snow hexagon badge (8.8:1 on dusk, 11:1 on dusk-deep; the mark itself is untouched), favicon and apple icon.
- Bug: Next 16 no longer switches off `scroll-behavior: smooth` during a page change, so the new page glided to a random
  section. Fix: `data-scroll-behavior="smooth"` on `<html>`. New `tests/a11y/navigation.spec.ts` (red before, green after).
- Colorado focus, new glazing photo (Unsplash, credited), the privacy page, one drawing per inner page, shorter titles
  (new 60-character test), "Glazing questions", site-voice messages, rate-limit ids 2201 and 2202.
- Reviews once on the whole branch: review-code, review-a11y and review-security, then a design critique from screenshots
  at 1440 and 390. Fixed: the drawing's class conflict, a missing under-stroke on the glazing curve, the deprecated
  `priority` prop, a privacy docblock that contradicted the copy, an inline error string. Deferred minors (older code): the
  logo's ", home" label and the skip link text are inline in JSX; ten unused photo entries and files; email helper cleanup.
- Judgment calls: photo drawings are snow with a dark under-stroke because amber vanished on wood and glass; the home
  "2 states" figure was dropped so the licensing line appears once; the local copy deck was edited so the verbatim SEO test
  still passes; the contact drawing shows only from 900px; privacy, thanks and 404 stay still; the 907 number was kept.

| Measure | Result |
|---|---|
| Wall-clock time | about 35 minutes |
| Commits | 6 |
| Time in checks | about 8 minutes (3 full checks through the commit hook, 3 Playwright runs, one Lighthouse run of about 3 minutes) |
| Time waiting on CI | not waited on; the PR is left for Grant's review |

## Last runs moved from STATUS.md by the 2026-12-13 "Catch up to the template again" run, unchanged

### Last run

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
### Last run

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

## Record: moved from STATUS.md on 2026-12-14 (unchanged)

## Last run

**Catch up to the template again, 2026-12-13** (site change run, one branch, one PR opened by the run lead). Opus 5.5 lead; a Sonnet
implementer did the port: the template's changes from 8c49fcd to its PR #83 (503 files added, 187 changed) three-way merged into this
site, each of this site's differences resolved in `docs/SITE-DIFFERENCES.md` (D1, D2, D10, D11 rewritten; D14a, D15, D16 added).

- **Proof:** a production build of this branch against one of `main`: every page identical at 390 and 1440 wide with
  `npm run report:changes -- --all` and `npm run compare:screens` (9 pages, exact, no tolerance; the 404 is unchanged markup); the HTML
  differs only in script and chunk references and one `height` attribute (D10). Added CSS is only the template's inert rules.
- **Checks:** `npm run check` passes; `npm run build:launch` stops at the same 27 placeholders as `main`. **The a11y suite does not pass yet** (G.4):
  every scan of a real page, the 404, the footer, the navigation and the owner page passes; the template's new specs for off features do not.
- **Judgment calls:** `brand.json` is the template's default, not Dusk (its contrast rules would refuse Dusk); lead-source capture left
  out (D15); the template's example pages copied for the 30 sample asks (D16); `check:design` skips the 400 to 700 weight rule while
  `fixedBrand` is true (Manrope's weight 300); `seo.ts` reads the business name from `business.json` and the 404 copy moved to
  `not-found.ts` so no browser file carries `site.config.ts` (the template's new build check).

| Measure | Result |
|---|---|
| Wall-clock time | about 1 hour 30 minutes of implementer time |
| Commits | see the PR (the port is one branch of a few commits; the merge was done file by file, so only the last is a green commit) |
| Time in checks | about 25 minutes: the full check twice, five production builds, the screenshot gate, the a11y suite |
| Time waiting on CI | not measured here; the run lead opens the PR |

## Record: moved from STATUS.md on 2026-12-14 (unchanged)

### Last run

**Build 10 port and a green a11y check, 13 to 14 December** (stage 3 of the run "Edit mode build 10"; PR #36, merged by auto-merge once
every required check was green). Opus 5.5 lead; one Sonnet implementer.

- **Port:** the template's PRs #84 to #93 (big asks, thin and off; Edit mode build 10: the computer panel, Everywhere, reach, credits,
  the note box, Events, What changed, reorder and hide, tap what I meant, Format, the two films, `/blocks/dark`, `fixedMenu`; the a11y
  run's 13-minute cap and a test server that compresses each file once). Every feature off. `fixedMenu: true`, `fixedBrand` as before.
- **a11y, fixed at the cause:** the library blocks now read the `--hl-*` colors, which `palette.css` maps onto Dusk so every checked pair
  passes; every site block marks its fields; the template's specs read this site's own pages and settings (template PR #92); the six
  menu tests check the refusal instead of skipping. `split-list` points and `what-we-do` photos became lists of objects (pages migrated).
- **Proof:** CI all green (check, a11y 689 passed in 7.3 minutes, lighthouse, dependency-review, CodeQL). Every page identical to
  `main` at 390 and 1440 wide (`report:changes -- --all`, `compare:screens`); production HTML differs only in script references and D10's
  `height`.

| Measure | Result |
|---|---|
| Wall-clock time | about 2 hours (21:50 to 23:50 UTC, 13 December, with two other stages running beside it) |
| Commits | 2 plus this STATUS commit |
| Time in checks | about 35 minutes (the full suite three times locally, two production builds, the screenshot gate) |
| Time waiting on CI | about 15 minutes |

## Last run

**Owner home, guide and note, 14 December** (stage 2 of the run of 14 December; the template's #95 to #98 first tested on a real site).
Opus 5.5 lead; one Sonnet implementer for the port.

- **Port:** the owner home, handoff guide and monthly note, with every site difference kept (fixed brand and menu, `/contact-us`,
  editor off; D18). The guide's cover puts the light logo on Dusk, and its stills tap this site's `home-hero`. Wording fixes found here
  went back into the template (#98) and came back in this PR.
- **Proof:** full `npm run check`; the owner page, guide and note a11y specs (92 passed); an editor-off production build identical to
  `main` file for file.
- **Built for Grant, outside the repo:** the guide (15 pages, 8 stills; no photo still because the photos are not image fields) and
  the November note (26 changes from GitHub; speed and contact counts not connected).

| Measure | Result |
|---|---|
| Wall-clock time | about 50 minutes (01:58 to 02:45 UTC, beside stage 1's last PRs) |
| Commits | 5 plus this STATUS commit |
| Time in checks | about 10 minutes |
| Time waiting on CI | see the PR |

## Moved out of STATUS.md on 2026-12-24 (unchanged)

### Needs Grant A, as it stood before the launch list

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

### Needs Grant F and the settled parts of G

**F. Done, 2026-12-13:** the four improvements, rule 19 and the search checks are ported (docs/SITE-DIFFERENCES.md). After launch run
`npm run check:search -- structural-integrity-engineering.com` (robots.txt, sitemap, one canonical tag per page, Organization data).
Set `listings` in `src/content/business.json` only if Dylan has a Google or other business listing (`staffedLocation` stays `false`:
no storefront).

3. Resolved 14 December (build 10 port): the six menu tests no longer skip; with `fixedMenu: true` they check that this site refuses a menu change (D7).
4. Resolved 14 December: the `a11y` job is green (689 passed, 0 failed, 7.3 minutes in CI). The template's library blocks are drawn on Dusk through this site's
   `palette.css` mapping of the template's 13 colors (every checked contrast pair passes; `/blocks` and `/blocks/dark` scanned), and every site block is marked
   for Edit mode (D3, D4, D11, D16, D17). Copy to approve: the section picker's name for `how-we-work` is now "How we work" (was "Numbered steps", which
   duplicated the library's `steps`), plus the template's build 10 words (its PRs #86 to #93).
5. The suite's time: 7.3 of 13 minutes in CI. If it nears the cap, the template's three-shard workflow is the fix (owner-only;
   `docs/proposals/` in the template, `a11y-shards/ci.yml.proposed`).

### Last run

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

### Needs Grant E, in full

**E. Content fast lane (`docs/proposals/content-fast-lane.md`, proposal, not in force)**
1. Read the three proposed files (`docs/proposals/content-fast-lane-files/`, rebased onto this site) and the rule;
   approve or reject.
2. Make `change-scope` a required check the CLAUDE.md way: 5 clean runs (it already runs on every PR), then a proof PR
   "PROOF - DO NOT MERGE: change-scope", closed with `gh pr close --delete-branch`.
3. Ruleset first: add `change-scope` to "Protect main". Then copy `ci.yml.proposed` to `.github/workflows/ci.yml`,
   `lighthouserc.cjs.proposed` to `lighthouserc.cjs` and `site.a11y.spec.ts.proposed` to `tests/a11y/site.a11y.spec.ts` in
   your own terminal, and run the checks.
4. Watch the first content-only PR: `a11y` and `lighthouse` should name only the touched pages.

### Current state, "Caught up to the template", as it stood

- **Caught up to the template (main at its PR #83, Edit mode builds 1 to 9):** every page is a JSON page file built from 20 site blocks;
  the site editor, owner uploads, collections, business details, the site notice, owner-built forms, the catalog, gift cards (Stripe
  and PayPal), booking, ad tracking and every Edit mode build (tap to edit, the ask box, try-it mode, the tile sheet, looks, the
  Business tile, easy sign-in) are in the code and all **off** (`docs/SITE-DIFFERENCES.md`, D15). The four improvements that came from
  this site are now the template's own settings here: `contact.pagePath` `"/contact-us"`, `fixedBrand` `true` (this site's own
  `palette.css`, `fonts.ts` and logo), two-level page files and software-rendered screenshots. Every page is pixel-identical to
  `main` at 390 and 1440 wide (the one markup change: `height="959"` on one photo, D10). No account, secret, binding or DNS was created.

### Needs Grant C, in full (turning the editor on, with this site's names)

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

## Last run of 15 December 2026 (moved out of STATUS.md on 2026-12-24, unchanged)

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

## Last run of the build 12 port (moved here unchanged on 2026-12-29)

Step 2 of an autonomous run over four repos, in the cloud. One pull request. Opus led and reviewed; Sonnet and Opus builders did the port, the sections and the browser tests.
- **The real starting point:** the template's #98, not #83 as this page said (worked out from the code, file by file). Now at its #148.
- **This site's sections:** the editor names their items in plain words (a service, a question, a step) and its job list finds them, for the day the editor is on. No section here has a price.
- **Off:** everything new (`docs/SITE-DIFFERENCES.md`). The editor still refuses brand and menu changes.
- **Browser tests run in five groups** (Grant copied the workflow file); one job no longer fit them.
- **Proof:** the pages at 390 and 1440 wide are pixel-identical to `main`; the comparison is in the pull request.
- **Dependabot:** #42 and #43 merged on 24 December and are in `main`. None is open.
- **Lines corrected in this file:** the port point, and Needs Grant A (rewritten as one list; the old text is in the history file).

| Measure | Value |
|---|---|
| Wall-clock time | started about 23:20 UTC on 23 December; built by 04:20, merged 00:06 UTC on 25 December |
| Commits | see the pull request |
| Time in checks | about 1 hour of machine time, side by side with the building |
| Time waiting on CI | 8 minutes for the last run, in five test groups |
