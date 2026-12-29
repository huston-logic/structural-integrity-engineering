# Status: structural-integrity-engineering

Business priorities live in the Google Doc "00 Huston Logic: Source of Truth"; this file is the repo's status.
Rules for keeping it: CLAUDE.md, "Status and source of truth". How sites are built: `docs/PROCESS.md`. Older history:
`docs/history/STATUS-history.md`. Deliberate differences from the template: `docs/SITE-DIFFERENCES.md`.
Updated 29 December 2026, at the end of the port of the template's work after build 13, part A.

## Current state

- **Repo:** `huston-logic/structural-integrity-engineering`, from the `huston-logic/site-template` GitHub template.
- **Site:** Structural Integrity Engineering (Dylan Gassmann, structural engineer, Colorado), replacing his Wix site at the
  same addresses. Design: option G, "Dusk", now in the blue of Dylan's earlier logo (was teal; 15 December). Pages: `/`, `/services` and its three service pages,
  `/about-us`, `/contact-us`, `/contact-us/thanks` (noindex), `/privacy`, the 404.
- **At the template's newest code (its #148, 24 December):** the last port before it really stood at the template's #98 (this page said #83).
  Every page is a JSON page file built from 20 site blocks. The site editor, Edit mode through build 12, uploads, collections, owner-built
  forms, the catalog, gift cards, booking, ad tracking, the owner home and the monthly note are in the code and all **off**
  (`docs/SITE-DIFFERENCES.md`, D15). Every page is pixel-identical to `main` before the port at 390 and 1440 wide. No account, secret,
  binding or DNS was created.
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
- **The template's newest work, everything off (29 December):** an owner's change cannot fail a check and a stopped change loses
  nothing; buttons, places, the menu, Format, "ask for anything", Send to a person, Build it for me and a phone copy of an
  uploaded photo (D20, D21). `bigAsks.perMonth` is 0 because the editor is off. A visitor's pages are the same (18 screenshots identical).
- **On hold (Grant, 29 December 2026):** the port of the template's #163, #164, #166, #167 and #168 (asking for a change as a conversation, with photos). When
  he says so, a run takes them, everything off, in one pull request. Dependabot #47 is open (a new Next.js among its six: compare the pages first).
- **Live:** nothing yet (production is the workers.dev link from the first Cloudflare build).

## Needs Grant

**A stopgap to know about (decide with the template).** On a phone the header stops following the page if the business name passes 34
letters, the email 48, or any social link is added. Today's details trigger none of it. It exists only because the accessibility scan,
scrolled to the very end of a page, counts a footer link under the pinned header as too small a target. The lasting fix is in the scan
(it already makes that exception for one page); that loosens a required check, so it is yours to approve. Then this rule goes.

### A. The launch list (only what is still open, in order)

Values with an account stay with you: they go into a dashboard or a hidden prompt, never into chat, a pull request or a log.

**Ask Dylan (one message, all at once)**
1. Is "Structural Integrity Engineering, Inc." the exact company name for the footer and the privacy page?
2. Your phone number is a (907) number (Alaska). Keep it, or give a Colorado one?
3. Please read the privacy page (`/privacy` on the preview link) and say it is right.
4. Are these lines OK? "We" (you work alone); the four conditions on the home page; "Thanks. Your request is in, and Dylan will reply
   soon."; "You get a clear proposal with deliverables, pricing and schedule."; the page heading "Commercial design"; and the
   "Commercial" and "Glazing" lines and the About statement in the table of pull request #35.
5. Read the automatic email people get after the form (it opens "Hello," and closes "Talk soon,"). OK as it is?
6. Which email address do you want to sign in with later, when you change the site yourself?
7. Who has the login for your domain name (where `structural-integrity-engineering.com` is registered) and for its DNS records? Is your
   email on Google Workspace?
8. If you have them: a sharper portrait, photos of finished projects, and one or two client quotes (with the client's written OK). Do
   you have a Google Business listing? Not needed for launch.

**Grant does (in this order)**
1. **The spam check.** Cloudflare dashboard, **Turnstile**, **Add widget**: name `structural-integrity-engineering contact`, hostnames
   `structural-integrity-engineering.com` and your `<account>.workers.dev`, mode Managed, **Create**. Give a run the *site* key (it is
   public; it goes in `contact.turnstileSiteKey` in `site.config.ts`). Keep the *secret* key for step 4.
2. **Email sending.** Resend, **Domains**, **Add domain** `structural-integrity-engineering.com`; add the records it shows at Dylan's DNS
   (README, "Accounts and DNS": one TXT, two CNAMEs, no MX, and never touch Google's own SPF line). Wait for **Verified**. Then **API
   Keys**, **Create API key**, permission **Sending access**, that domain only.
3. **The Sheet.** Make a Google Sheet `Structural Integrity Engineering contact form` with tabs `Submissions`, `Preview`, `Forms` and
   `Forms preview` (header rows: README, "Accounts and DNS", and B below). **Extensions**, **Apps Script**: paste
   `docs/apps-script/contact-sheet.gs`. **Project Settings**, **Script properties**: add `SHEET_SECRET`, a long random value. **Deploy**,
   **New deployment**, **Web app**, execute as **Me**, access **Anyone**, **Deploy**; copy the address.
4. **The four secrets.** In Terminal, in this repo's folder, run each line and paste the value when it asks. First see what is there:
   `npx wrangler secret list` (names only).
   `npx wrangler secret put TURNSTILE_SECRET_KEY`, `npx wrangler secret put RESEND_API_KEY`,
   `npx wrangler secret put SHEET_WEBHOOK_URL`, `npx wrangler secret put SHEET_WEBHOOK_SECRET` (the same value as `SHEET_SECRET`).
   Then the same four for previews: `npx wrangler preview base-config secret put <NAME>`.
5. **Give Claude Dylan's answers and the site key.** A run makes one pull request with them; its preview link is the last look.
6. **Test the form on that preview:** send one message. Expect a row on the `Preview` tab and an email starting `[Preview]`. Delete the row.
7. **The site address for the build.** Cloudflare, **Workers & Pages**, `structural-integrity-engineering`, **Settings**, **Builds**: add the
   variable `NEXT_PUBLIC_SITE_URL` = `https://structural-integrity-engineering.com`. Leave the build command at `npm run build`
   (`build:launch` would stop on the archived example files, `docs/SITE-DIFFERENCES.md`, D12).
8. **Launch: point the domain here.** In the same Worker: **Settings**, **Domains & Routes**, **Add**, **Custom domain**, first
   `structural-integrity-engineering.com`, then `www.structural-integrity-engineering.com`. The domain's DNS must be on Cloudflare for
   this (if it is at Wix or a registrar, add the site in Cloudflare first and change the name servers there; copy every mail record
   over before you do). The page addresses are the same as on the Wix site, so no redirects are needed.
9. **Check the live site.** Open it on your phone, send one real form (email to Dylan, the automatic reply, a row on `Submissions`; delete
   the row). In Terminal: `npm run check:search -- structural-integrity-engineering.com`. In Google Search Console: add the domain, then
   **Sitemaps**, submit `sitemap.xml`. Only then cancel the Wix plan.
10. **Small choices, any time:** visitor counts with Cloudflare Web Analytics (no cookies; yes or no); the logo Google may show is the
   light mark, which can vanish on white (use the dark app icon instead?); the link-preview picture uses the font Outfit until two
   Manrope TTF files are added to `src/assets/og`.

**B. Forms (from the forms port).** In Dylan's Sheet: update the Apps Script from `docs/apps-script/contact-sheet.gs`, add
two tabs "Forms" and "Forms preview" with the header row `Received (UTC) | Form | Name | Email | Answers | Mode | Came from | Campaign | Click ID | First seen (UTC) | Days to note`
(the last five hold "Not known" until lead-source capture is on, item G.2), and deploy a new version of the same web app. The contact
tab keeps its 8 columns. Set `TAB_FORMS` and `TAB_FORMS_PREVIEW` only if the tab names differ.

**C. Turn the editor on, after launch, on the live domain.** Every step with this site's names (the GitHub App, two KV namespaces, the
Access application, the `editor` values, the test) is in `docs/history/STATUS-history.md`, "Needs Grant C, in full"; the general guide is
`docs/EDITING.md`, steps a to g. New since then: `editor.editMode.enabled` and `editor.editMode.nudges.enabled` are `false` here; set both to
`true` in the same pull request to give Dylan tap-to-edit and the quick questions. Build it for me stays off
(`bigAsks.perMonth` 0) until you want it; it then needs the workflow files in `docs/proposals/big-ask-files/`, copied by you.

**D. Turn uploads on (docs/EDITING.md steps h to l), after C.** Bucket `structural-integrity-engineering-uploads`, private,
31-day inbox expiry; then `editor.uploads` in `site.config.ts`. The full steps with this site's names are in
`docs/history/STATUS-history.md` ("Needs Grant D, moved 2026-12-11").

**E. Content fast lane** (a proposal, not in force): read `docs/proposals/content-fast-lane.md`; approve or reject. Its four steps are in
`docs/history/STATUS-history.md`, "Needs Grant E, in full".

**G. Decisions from the port (yours).**
1. Whether to keep `height="959"` on `/images/chalet-snow-640.jpg` (it was declared 960 but the file is 959; nothing on the page moves).
2. Lead-source capture (the template's first-party `hl_src` cookie for ad clicks) is left out of this site's page layout and contact form;
   turning it on needs the privacy page words first (D15). Ad tags, payments, booking, the catalog and Edit mode stay off until Dylan asks.
3. Owner home, guide and note (D18): the guide (15 pages) and the November note are on a private page for you (link in the run
   summary). Before handing over: switch on the editor (section C), rebuild the guide with `npm run handoff:guide -- --shots`
   (it says "not switched on yet" in three places until then), and walk it with Dylan. Copy to approve: the guide's words for an
   engineering firm (the big-ask example is booking), the plan section's "No charge" with the plan's lines, and Dylan's "we" vs the
   guide's "you". His photos are not image fields, so the guide tells him to send photos to Huston Logic even with uploads on.

## For the master

Earlier lines moved to `docs/history/STATUS-history.md` on 2026-12-11; the master has them.

- Dylan's site moved from teal to the blue of his earlier logo, at his request.
- Dylan's site has the owner home, the handoff guide and the monthly note, off until its editor is on; his plan is Standard with no charge.
- Dylan's site has everything the template has, through Edit mode build 12; all of it is switched off and no page changed.
- Dylan's site has the template's newest editor work, including ask for anything; all of it is off and no page changed.
- The newest part of the editor (the conversation) waits for Dylan's site until Grant says so.
- Dylan's site is ready for its launch list: one message of questions for Dylan, then ten steps for Grant.
- Alaska is back: Dylan's site says Colorado and Alaska on Home, About and Services.
- The time claims are gone: no 48-hour reply, two-day quote or 10 years figure anywhere on Dylan's site.
- Line drawings are off the photos on Dylan's site; only About and Contact keep one, on plain background.
- Dylan's site uses his new light logo, with no badge behind it.

## Last run: the template after build 13, part A, everything off (2026-12-29)

Autonomous, in the cloud, on pull request #46. One three-way merge of the template's range.
- **This site's sections:** seventeen take a row of buttons, three say why not; two section buttons can be taken out; three
  top photos ask for a phone copy. No words changed.
- **Proof:** a production build before and after, every page at 390 and 1440 wide, pixel-identical; no editor code or new script.
- **The red `lighthouse` job on #46** was the busy owner's copy; the phone copy is the fix.
- **Left as it was:** the header stopgap (Needs Grant, top).

| Measure | Value |
|---|---|
| Wall-clock time | about 3 hours |
| Commits | see the pull request |
| Time in checks | about 1.5 hours of machine time, mostly browser tests |
| Time waiting on CI | not waited on; the pull request merges by itself when its checks pass |
