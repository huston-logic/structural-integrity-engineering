# Where this site differs from the template

This site is built from `huston-logic/site-template`. Its addresses match Dylan's old Wix site, its design is "option G,
Dusk", and it has a Services submenu. So a few things are not what the template has. Each one is small and lives in one
place. When a later template update is brought in, re-apply what this page lists (the template files are overwritten,
the lines below are not). The template's own `fixedBrand`, `contact.pagePath` and two-level addresses came from this site
(the 2026-12-13 port, through template PR #83): D1, D2 and most of D11 are now the template's own settings, and the notes
say what is still this site's.

## D1. The contact page is /contact-us

- **What:** the contact page is `/contact-us` and its thanks page `/contact-us/thanks` (the template's default is `/contact`
  and `/contact/thanks`). It is the template's own setting now: `contact.pagePath` is `"/contact-us"` in `site.config.ts`
  (and `contact.bookingFallbackPath` `"/contact-us#book"`), and `npm run sync:config` writes
  `src/blocks/contact-path.generated.ts`, the one module code reads `CONTACT_PATH` and `THANKS_PATH` from (re-exported by
  `src/blocks/schema.ts`).
- **Why:** these are the addresses of the old site, so no link breaks.
- **What is this site's:** the thanks page is built by the template's catch-all route (`src/app/(site)/[...path]/page.tsx`),
  but it draws `src/components/hl/ThanksView.tsx`, which is this site's own static page (heading, line and Home button; no
  first name, D14), not the template's. The contact page file is `src/content/pages/contact-us.json`. Tests that name the
  template's `/contact` read `CONTACT_PATH` instead (the editor's fake repository does it for every page file it is given, D16).
- **Re-apply on a port:** `contact.pagePath` and `bookingFallbackPath` in `site.config.ts`, `ThanksView.tsx`, and a grep for
  `"/contact"` in new template tests.

## D2. Page paths can be two levels

- **What:** `/services/residential-structural-design` and its two siblings are page files. A `/` in a path is `--` in the file
  name: `services--residential-structural-design.json`. The template does this itself now (`PAGE_PATH_RE`, `pathForFile`,
  `fileForPath` in `src/blocks/schema.ts`, `PAGE_FILE_RE`, the catch-all route `src/app/(site)/[...path]/page.tsx`); this
  site's files port unchanged.
- **Re-apply on a port:** nothing; the files are the same.

## D3. The menu stays in nav.ts

- **What:** the header and footer menu come from `src/content/nav.ts`, not from the page files' `menu` entries. Page
  files here have no `menu`. `Header.tsx`, `HeaderNav.tsx` and `Footer.tsx` are the site's own.
- **Why:** the template's menu model (header, footer, legal) cannot say that Services has three sub-pages.
- **`fixedMenu` is true** in `site.config.ts` (the template's own switch since its build 10, docs/TEMPLATE.md, "G. A fixed menu"): the
  site editor refuses every menu change (a page's `/menu/...`, a new page's menu entry) with the one message in
  `src/settings/menu-fixed.ts`, and Edit mode's sheet offers no menu choice. D7 is a second, older guard on top of it.
- **Re-apply on a port:** do not take the template's versions of those three files or of `nav.ts`; keep `fixedMenu: true`.

## D4. Site blocks, bands and no glows

- **Site blocks.** Nearly every section is a site block (`src/site-blocks/`, 20 of them). Each is a thin adapter over a
  section component in `src/components/hl/`, which carries its own band color and spacing. Their definitions use
  placement `rhythm: "none"` (added to `src/blocks/rhythm.ts` and `Placement` in `src/blocks/schema.ts`), and motion
  entrance `none` (`src/site-blocks/motion.ts`), because the sections have their own CSS reveals. Their copy is in the
  page files. Photo sizes come from the files and the phone copies from `src/site-blocks/photos.ts`, through `src/lib/photo-files.ts` (D10).
- **No glows.** Dusk has none. `BlockView` in `src/blocks/BlockRenderer.tsx` renders no glow and its wrapper is not
  `relative`, so blocks paint in the same order as before the pages were blocks (a positioned wrapper changed the
  anti-aliasing of the sticky photos on the service pages). `Glow.tsx` stays for the video poster.
- **Library blocks read Dusk as a dark palette.** The template's thirteen color names (`ink`, `ink-2`, `silver`, `silver-2`, `white`,
  `green`, `green-deep`, `green-edge`, `tint`, `glow`, `mint`, `rust`, `hairline`) are Tailwind utilities that read their
  `--hl-*` variable (`src/app/hl.css`, second `@theme inline`, as in the template), and `src/app/palette.css` gives those thirteen
  variables Dusk values as a dark palette: `silver` is the page (dusk), `silver-2` the footer (night), `white` a card or panel
  (dusk-deep), `ink` the text (snow), `ink-2` the muted text (mist), `green` and its two deeper forms the accent (amber), `tint`,
  `glow` and `mint` the deeper fills, `rust` the warning (error, 6.0:1 on dusk) and `line` the divider (rule). Every pair in
  `src/brand/contrast-pairs.ts` passes with them (`failingPairs` returns none), and because every utility reads its variable, the dark
  fixture on `/blocks/dark` re-colors every block, so the accessibility run checks the library blocks on a dark page twice (Dusk on
  `/blocks`, the fixture on `/blocks/dark`). The library blocks were first mapped the other way (ink as the dark fill, white and
  silver as snow), which put muted text (mist) on a snow panel at 1.4:1; no live page uses them, so no page changed.
  **This site's own sections never use these names**: they use the eight Dusk utilities (`bg-dusk`, `bg-night`, `text-snow`,
  `text-mist`, `text-amber`, `border-rule`, `text-error`), so their pixels do not depend on the mapping. The one component of
  this site's chrome that used the template's names, `Notice`, now uses `bg-night text-snow` and a snow focus ring (the same
  look it had). `ink` itself: the template's `globals.css` no longer hard-codes `--color-ink: #29332d`; this site's `ink` was never
  that (it was night, `#152838`, and is now snow from `--hl-ink`), so the template's fix is taken and nothing on a live page
  moved. The other mapped names are `font-ui` (the one typeface), `rounded-btn` (a pill), `rounded-card` (square, photography
  stays square), `font-voice` (the one typeface, no accent serif here), `text-quote` (the `h4` size), `shadow-chip` (a soft night
  shadow) and `max-w-title` (18em). `Card` is a dark box (`tint` fill, `rule` border, snow text); `PostBody` links underline in
  amber; `Notice` resolves its link with `resolveHref` (so `@booking` works).
  The library's type steps (`text-list`, `text-blurb`, `text-item`, `text-card-title`, `text-subhead`) and measures
  (`max-w-intro`, `max-w-narrow`, `max-w-heading`) are set to sizes near the site's own scale. Nothing else in the
  library blocks was changed. `HeroContent` in `PageHero.tsx` is the site's hero text for the library hero block.
  On Dusk the library blocks read as dusk sections with deeper panels; none is used on a real page (they are in `/blocks` only).
- **Two forms on the showcase.** `ContactForm` takes an optional `name`; the contact-page block passes its own name when it is not the page's first block, so `/blocks` (which also shows the library's contact-form block) has no duplicate landmark.
- **`@booking`:** `src/blocks/links.ts` falls back to `CONTACT_PATH` when the site has no booking link
  (`bookCallHref()` can be null here).
- **Re-apply on a port:** the `none` entry in `rhythm.ts`, the `BlockView` wrapper, the `hl.css` mapping block, the thirteen values in
  `palette.css`, `Notice.tsx`, `links.ts`.

## D5. Not ported: thanks page link check

The template checks the links on its thanks page against archived pages (`thanksPageLinks`). This site's thanks page
links only to `/`, which must always be live, so `src/lib/pages.ts`, `src/lib/site-content.ts`, `scripts/check-content.mjs` and
`scripts/import-catalog.mjs` do not pass those links. `src/lib/thanks-links.ts` is kept as the template has it, and the template's tests of it pass.

## D6. Tokens, motion and the screenshot tool

- **Tokens only.** The primitives took their widths, spacing and sizes from brackets such as `max-w-[22em]` and
  `py-[104px]`. `npm run check:design` forbids that, so they are theme tokens now (`max-w-em-22`, `py-26`, `split:`
  for the 900 px breakpoint, `text-label`, and a few `@utility` rules in `hl.css`). Every value keeps its pixels.
- **The line drawings.** The check allows keyframes to animate only opacity and transform, and style props are forbidden.
  The lines of the drawings (`.hl-draw`) are now drawn by a transition of `stroke-dashoffset` from `@starting-style` instead of a
  `hl-draw` keyframe, and each element's delay is a `draw-at-N` class (N in hundredths of a second, listed for Tailwind
  with `@source inline`) instead of an inline style. The finished drawing and the timing are the same; a browser without
  `@starting-style` shows the finished drawing. The blocks declare no `signature`, which names a keyframe.
- **Screenshot tool.** `scripts/change-report.mjs` launches Chromium in software rendering and decodes every photo
  before the shot (the template has this now, with `--all`).

## D7. A page file cannot have a `menu`

- **What:** the template's page files may carry a `menu` entry (label, order, places). On this site the menu is
  `src/content/nav.ts` (D3), so a `menu` on a page file would do nothing and look as if it worked. The validator
  (`validatePages` in `src/blocks/validate.ts`) now refuses it, with `MENU_REFUSED`: "The menu on this site is set by
  Huston Logic, so remove "menu" from this page." The site editor runs the same validator, so a chat change that sets a
  menu comes back as a problem in the change list, and nothing is changed. The existing menu shape checks still run.
- **Why:** the owner must not be told a page is in the menu when it is not.
- **Where:** `MENU_REFUSED` and the line that uses it in `src/blocks/validate.ts`; the "Change the menu" item in Lane 3 of
  `docs/EDITING-LANES.md`; tests in `scripts/check-content.test.mjs` and `worker/editor/site-differences.test.ts`. The
  editor's own code and tools still mention menus (`worker/editor/change-list.ts`, `read-tools.ts`, `tool-schemas.ts`);
  they were left as the template has them, so their wording is wrong for this site only for a menu that is refused anyway.
  The editor's test pages (`worker/editor/test-support.ts`) and the scope-check fixtures have no `menu`.
- **Edit mode:** its "New > Page" screen offers a menu choice; with Edit mode on, choosing it would be refused by this rule, so a
  page made there should say "not in the menu". Edit mode is off here (D15).
- **Beside `fixedMenu` (D3):** `fixedMenu: true` stops the editor from changing a menu; the validator rule stops a page file from carrying one at
  all (a hand edit, a file brought from another site). The template's tests that need a page in a menu therefore check the refusal
  here: `SITE.menuInPages` is `false` in `worker/editor/test-support.ts`, and the tests branch on it and on `SITE.fixedMenu`
  (`fixed-menu.test.ts`, `build4-fixes.test.ts`, `edit-mode-history.test.ts`, `edit-mode-build6.test.ts`; see D16).
- **Re-apply on a port:** the refusal in `validate.ts`; keep `menu` out of this site's page files and test fixtures (D16).

## D8. The owner page wears Dusk

- **What:** the owner page and sign-in page (`worker/editor/owner-page.ts`) take ten colors named for the template's
  palette (`white`, `ink`, `green` ...). This site's palette is Dusk, so `worker/editor/theme.ts` (`ownerTheme`) maps
  Dusk onto those ten roles; `worker/index.ts` and `tests/a11y/owner-page.spec.ts` call it. Dusk has no red that reads on
  a light page, so the warning color is left empty and the page uses its own dark rust.
- **Re-apply on a port:** keep `theme.ts` and its two callers; do not pass `siteConfig.theme.colors` straight in.

## D9. The site editor is off, and its factory checks no thanks links

- `editor.enabled` is `false` in `site.config.ts`, with no owner email, Access team, GitHub App id, KV id or workers.dev
  subdomain. `editor.github.owner` and `.repo` name this repo. `editor.rateLimitId` is `2203`, reserved in
  `docs/HOSTING.md`; no binding uses it until the editor is on.
- `worker/editor/factory.ts` passes no thanks-page links to the validator (see D5), and so does not import
  `src/content/contact.ts`, which imports `site.ts`; the Worker must never import `site.ts`.
- The editor's test fixtures use `CONTACT_PATH` and `fileForPath` (D1, D2); `worker/editor/site-differences.test.ts` tests
  reading and proposing a change to a two-level page.

## D10. Site-block images have a shape, and the photo blocks read Dusk

- **What:** the template's image fields name a crop shape (`shape: "3:2"` ...). The site blocks show fixed site photos, not
  cropped ones, so each site block's image field names the shape its photos already have (3:2 for the service and photo heroes
  and the wide About photo; 4:5 for the home hero, the service cards and What we do, whose pair of photos is trimmed to 4:5
  while a single photo shows at 4:3, which the field's help says). The About portrait is shown whole, not trimmed; its field
  says 4:5, the nearest shape (the photo is 3:4), and its help says so. The shape only feeds the catalog and the editor's
  "will be trimmed" note. A `focus` on a site block's photo is accepted and ignored.
- **Photo sizes come from the files** (the template's `photoFile`, `src/lib/photo-files.ts`): a site section can show any
  photo in `public/`, including an owner's upload. The smaller copies phones are offered are listed in
  `src/site-blocks/photos.ts` (site-owned), which replaced `src/content/photos.ts`. One number moved: `chalet-snow-640.jpg` was
  declared 640 by 960 but the file is 640 by 959, so its `height` attribute is now 959; the picture is drawn in a fixed 4:3
  box, so nothing on the page moves (the pixel proof of the port covers it).
- **Dusk:** `Photo` and the PDF link pill use `bg-tint` and `text-tag`. In the library block of `src/app/hl.css`,
  `tint` is `dusk-deep` and `text-tag` is 13 px.
- **Re-apply on a port:** the `shape` on each site block's image field; the two lines in `hl.css`; `CONTACT_PATH` and no
  `menu` in the upload tests' fixtures (`uploads-acceptance.test.ts`, `owner-uploads.test.ts`); `pages.ts` and
  `check-content.mjs` pass no thanks-page links (D5).

## D11. Brand stays fixed: the template's `fixedBrand`

- **What:** the template moved colors, fonts and the logo to `src/content/brand.json` so the owner can change them by chat.
  This site's brand does not fit it (Dusk has 8 colors, one typeface and a drawn SVG mark), so `fixedBrand` is `true` in
  `site.config.ts` (docs/TEMPLATE.md, "F. A fixed brand"): `src/app/palette.css` and `src/lib/fonts.ts` are this site's own
  hand-written code, `npm run sync:config` only checks that both exist and that the palette defines every `--hl-*` color the
  template's library blocks use, the editor refuses every brand change with one message ("On this site the colors, fonts and
  logo are set by Huston Logic, so they cannot be changed here. Ask Huston Logic."), and the change scope makes `brand.json`,
  `palette.css` and `fonts.ts` tier 3.
- **Colors:** dusk `#274861`, dusk-deep `#1F3C51`, night `#152838`, snow `#EEF3F7`, mist `#C4D4E1`, rule `#4A7590`, amber `#F2B266`, error `#FFB3A6`: the blue of Dylan's earlier logo, changed from teal on 2026-12-14 at his request (docs/STYLE-GUIDE.md §2).
- **What is this site's:**
  - `palette.css` holds the 8 Dusk colors and, after them, the template's thirteen color names (`--hl-silver`, `--hl-ink`,
    `--hl-green` ...) mapped onto Dusk as a dark palette that passes the template's contrast pairs (D4), so a library block that reads one
    still has a readable color. `hl.css` no longer holds the `:root` palette; `layout.tsx` imports `palette.css`.
  - `src/content/brand.json` is the template's default (light palette, Outfit/Inter/Newsreader, no logo), kept only because
    the template's validators, the editor and the try-it files read one. Nothing on the site uses it, and it does not match
    Dusk: its contrast rules would refuse Dusk's colors. Do not "fix" it to Dusk.
  - `theme.colors`, `theme.fonts` and `brand.logo` stay in `site.config.ts` (repeating Dusk) because the OG image route, the
    layout's theme color, `Logo.tsx` (the light SVG mark, `/brand/sie-mark-light.svg`, shown with no badge) and the homepage
    JSON-LD read them. Keep `theme.colors` equal to `palette.css`.
  - `npm run check:design` skips the template's "weights 400 to 700" rule while `fixedBrand` is true (`scripts/check-design.mjs`):
    Manrope loads as one variable file, so the big figures' weight 300 (`font-light`) is real.
  - `scripts/blocks-catalog.mjs` says "brand is not a setting here" in `docs/BLOCKS.md` and `docs/blocks.json` while `fixedBrand`
    is true.
- **Re-apply on a port:** `palette.css`, `fonts.ts`, `brand.json` (the template's default), the `ownFonts` lines in `check-design.mjs`,
  the `BRAND_FIXED` lines in `blocks-catalog.mjs`; do not take the template's `Logo.tsx`, `og.png/route.tsx`, `Footer.tsx` or
  `HeaderNav.tsx`.

## D12. The example items and the blog page are archived

- **What:** the template ships `src/content/pages/blog.json` and one example item per kind (post, video, episode, testimonial,
  team member) as `live` with `[[placeholders]]`. Here every one has `"status": "archived"` and `blog.json` has no `menu` (D7).
  Nothing is deleted; an owner can restore them by chat. The example post's link goes to `CONTACT_PATH` (D1).
- **Why:** live, they would put a `/blog` page, an example post and a feed full of placeholders on Dylan's site.
- **Nothing under `/blog` is built.** The blog route (`src/app/(site)/blog/[[...path]]/page.tsx`) must generate at least one
  address for a static export, so with `blog.json` archived it generates `/blog` and Next writes a 404 shell there and an
  empty `/blog/feed.xml`. `scripts/finish-build.mjs` removes `blog.html`, `blog.txt` and `blog/` from `out/` after the build
  when no live page has the path `/blog`. `src/lib/routes.ts` already leaves an archived page out of the sitemap, the a11y
  scan and Lighthouse. The validator does not force `/blog` live: it asks for a live `/blog` only when a post is live.
  Residue: each page's embedded route tree (`"s":["blocks","blog",...]`, invisible) names `blog` as a route.
- **Tests:** `scripts/finish-build.test.mjs`, `src/lib/routes.test.ts` (a consistency check that follows `blog.json`'s status).
  The editor's tests seed the template's own live examples from `worker/editor/fixtures/`, never this site's archived ones (D20).
- **To restore:** set `blog.json` to `live` (and add `menu` links in `nav.ts` if wanted), and the posts that are ready to `live`.

## D13. Business details are in `src/content/business.json`

- **What:** the public phone number, public email, address, hours and social links moved out of `site.config.ts`
  (`owner.phone` and `contact.linkedInUrl` are gone) to `src/content/business.json`, values copied exactly: name "Structural
  Integrity Engineering", phone "(907) 350-3456", email "dylan@structural-integrity-engineering.com", no address, no hours,
  no social links (there was no LinkedIn page). `contact.siteEmail` stays in `site.config.ts` (where notifications go).
  `business.timeZone` is "America/Denver". `src/content/notice.json` is `{ "text": "", "endsOn": null }`: no notice, and the
  `Notice` component (in `SiteChrome`) renders nothing for it.
- **Who reads it:** the footer, the contact page hero and band, the steps block's email line, the contact form's error line
  (the server blocks pass it in as `direct`), the logo's text and label, `og:site_name` and the OG alt, and the homepage
  JSON-LD name and email. `src/lib/direct-contact.ts` is the one reader for phone and email; it keeps this site's
  `telHref` (`tel:+1...`), not the template's digits-only one, so the links do not change.
- **Wiring colors:** `contact.emailColors` (the auto-reply) holds the Dusk values the email always used, and
  `editor.pageColors` holds `ownerTheme(theme.colors)` (D8); `worker/editor/theme.test.ts` keeps the two equal.
- **Re-apply on a port:** `directContact()` in the footer, contact hero and band, steps block and the contact blocks; `Logo.tsx`
  and `Footer.tsx` stay this site's; the Worker's auto-reply reads `contact.emailColors`, with no `schedulerUrl`.

## D14. Forms: the contact form stays this site's own

- **What:** the template's forms run (owner-built forms, the `form` block, `POST /api/forms/<id>`, the Forms Sheet tabs) is
  ported, but this site's contact form was not rebuilt on it. `ContactForm.tsx`, `src/lib/contact-validation.ts`,
  `src/content/contact.ts`, the contact page markup, `/api/contact`, its Sheet columns, its notification and its automatic
  reply are the site's own and unchanged (field ids `cf-*`, six required fields from `contact-fields.ts`, `THANKS_PATH`).
- **`src/content/forms/contact.json`** describes the same six fields (first-name, last-name, email, phone, location, scope: the
  deck's labels, limits, error messages, "Send request" and the thank-you line). It is not rendered from: it lets the content
  check, the form registry, the editor ("the contact form is Huston Logic's") and the change scope know the form exists, and
  `src/forms/contact.test.ts` keeps it equal to `contact-fields.ts` and checks both validators fail the same fields. A form file
  cannot say two things the contact form has: the autocomplete values (`given-name`, `family-name`, `tel`, `off`) and the phone
  rule (this site's 7 to 15 digits and 40 characters; a form file's phone is 7 to 20 digits and 30 characters), so those stay in
  `contact-fields.ts` and `contact-validation.ts`. `purpose` is set on first name (`name`) and city and state (`address`) so
  the editor's privacy note knows this site already collects names and addresses. `src/forms/contact.ts` has `contactDefinition()`
  and `CONTACT_BODY_BYTES` (16 KB); the template's `contactDefinitionFor(topic)` is gone (this site has no topic or partner variant).
- **Worker:** `worker/contact.ts` uses the template's one handler (`handleSubmission` with a per-form spec); `contactSpec` builds
  this site's six-field row, notification, Pipeline lead and reply, with no booking link (so `needsBooking` and `bookingUrl` are
  gone from `worker/forms.ts`, and `worker/forms.test.ts` has no `schedulerUrl`). The contact tests are unchanged.
- **`src/content/contact.ts` is wiring** in `scripts/change-scope-rules.mjs` (tier 3): it holds the contact form's error words, which
  `contact.json` repeats.
- **The form block is drawn on Dusk.** The template's light panel put `ink-2` (mist) and `rust` (error) on `white` (snow), at 1.4:1 and
  1.5:1. `FormView.tsx` and `form/controls.tsx` use the contact form's own look instead (a `dusk-deep` panel, `night` fields with a
  mist border and snow text, an amber button, error text in `error`; every pair is 7:1 or more), and `--text-chip: 16px` is in the
  `hl.css` mapping block. `NoScriptNote` links to `CONTACT_PATH`.
- **Test fixtures:** `worker/editor/forms-acceptance.test.ts` uses `CONTACT_PATH`, and expects no privacy note for a quote form
  (this site's contact form already collects names, emails, phone numbers, addresses and messages); `worker/forms.test.ts` posts
  this site's six contact fields to `/api/contact`.
- **Re-apply on a port:** keep `ContactForm.tsx`, `contact-validation.ts`, `contact.ts`, `src/forms/contact.ts` (and its test) and
  `contact.json` as they are; `contactSpec` in `worker/contact.ts`; the Dusk classes in the form view; the unchanged
  contact tests in `worker/contact.test.ts`.

## D14a. The forms port, after the template's Edit mode builds (2026-12-13)

- **Worker config:** `WorkerSiteConfig.contact.schedulerUrl` is optional again and the Worker never reads it (the automatic
  reply has no booking link); it is only there so the template's new test fixtures, which set it, still compile.
- **The Sheet range** of every row is now `'<tab>'!A:T` (the template's), whatever the width of the row; the contact row is still
  the same 8 cells.

## D15. The template's features are in the code and off

- **What:** the catalog, gift cards (Stripe and PayPal), booking, ad tracking and lead source, uploads, the site editor, Edit mode
  (tap to edit, the ask box, try-it mode, the tile sheet, looks, the Business tile, easy sign-in) and `editor.signInLink` are in
  the code and all off in `site.config.ts` (`payments`, `booking`, every `tracking` ID are `null`; `editor.enabled`,
  `editor.uploads.enabled`, `editor.editMode.enabled` (the template's default is `true`), `.nudges.enabled` (the same), `.catalog.enabled`,
  `.reviews`, `timed.rebuild`, every `motion` option, `.ai.enabled`, `.tryIt.enabled`, `.tryIt.previews`, `.tryIt.ai.enabled` and
  `signInLink` are `false`). A production build carries none of their code or markers. No account, bucket, namespace, App or
  secret exists for any of them.
- **Lead source is left out** (as on hustonlogic.com): the root layout has no `CAPTURE_SCRIPT`, so no cookie is ever set and every
  page's HTML is as before; the contact form's Sheet row (8 cells), notification email and Pipeline lead do not take the source
  (`worker/contact.ts` ignores the attribution; `worker/attribution-acceptance.test.ts` says so for the contact form and tests the
  owner-made forms, which do take the five source cells, empty until a cookie exists). Turning it on is Grant's decision, with
  privacy page wording first (docs/STATUS.md).
- **Site blocks carry Edit mode marks; the chrome nearly does not.** Every text field, button label and photo field of the 20 site blocks is
  marked with `field(pointer)` on the element that holds exactly its words (`npm run report:marks` says every text field is marked in
  the `/blocks` showcase, and that no mark wraps another). The header's menu and the footer's links carry none, and `Footer.tsx` has no
  sign-in link: add the link in the change that turns Edit mode on. (Two parts of the chrome are marked, because the template's own
  specs tap them: the logo's business name, `docMark(settings:business)` with `field("/name")` and the link's `logoMark`, and the
  footer's phone and email, `field("/phone")` and `field("/email")` under one `docMark`; the phone and email on the contact page and
  in the contact band are not, because they sit beside a block field.) The marks are attributes only; `Button` and `TextLink` use
  `Marked` (a `span` only in a build that carries marks), so a production build's HTML is the same as before. Two lists were
  made lists of objects so the owner can add, move and hide their items: `split-list` points are `{ text }` and `what-we-do`
  photos are `{ image }` (the page files are migrated; nothing changes on the page). The one `report:lists` finding left is
  `photo-hero` (two classless `<div>`s in a row, a text column and a photo, which are not a list), and `report:fixed-images`
  lists the contact band's background photo, the service cards' decoration photos (`service-choices` `photo` is a file name,
  `editInPlace: false`) and the contact form's honeypot label: design, not content.
- **The hero and the contact band draw their button with `ActionLink`** (so the owner can switch it between the Button and the Text
  link, build 10): `fallback="button"`, so a page that says nothing about a look renders exactly as before. The site block
  `how-we-work` is titled "How we work" (it was "Numbered steps", the same name as the library's `steps` block, which made the
  section picker list two blocks with one name).
- **Re-apply on a port:** the two `<head>` literals in `layout.tsx` (no capture script), `worker/contact.ts`.

## D16. The template's editor tests run on this site through `siteForm`

- The template's tests write a template site: pages with a `menu` and the contact page at `/contact`. This site refuses a `menu`
  (D7) and its contact page is `CONTACT_PATH` (D1). `worker/editor/site-form.ts` (`siteForm`) puts every page file the fake
  GitHub (`fake-github.ts`) is given, at the start or in `commitToMain`, into this site's form (no `menu`, the contact page moved).
  What the tests seed is the template's own, from `worker/editor/fixtures/` (settings, brand, example items, example pages).
  One line of those fixtures is this site's: the example post's link is `/contact-us`. No test is skipped for the menu: the
  template's tests about a page's menu entry branch on this site's settings (`SITE.fixedMenu`, `SITE.menuInPages`) and check
  the refusal (D3, D7). The 30 sample asks use the fixtures' pages (`sampleSiteFiles`, whose default is the fixtures folder, and
  which asks `/contact-us` for the template's `/contact`). The contact-form parts of `worker/attribution-acceptance.test.ts` and
  `src/collections/site-validate.test.ts` and the tracking spec name this site's six fields and `CONTACT_PATH`.
- `siteForm` also adds a `public/images/...` file to the fake repository for every photo a page file names, so this site's own pages
  (which show real photos) validate in the owner rig. The rig's fake AI (`edit-mode-rig.ts`) puts "A fresh second line" on the
  field labelled "Headline" and "A fresh headline" on the field next to it (the template's hero has an eyebrow before its headline;
  this site's first section opens with it).
- **Re-apply on a port:** new template editor tests should pass as they are; if one fails for a menu or `/contact`, change the
  fixture, not `siteForm`, unless every test does it.

## D17. The browser specs read this site's own pages, buttons and words

- `tests/a11y/edit-sheet-support.ts` reads Home's first section (`home-hero`), its headline, the other live page and the site's
  settings (`SITE.fixedBrand`, `SITE.fixedMenu`) so the template's Edit mode specs tap this site's words, not the template's. Three
  things were this site's to add: `DEMO_HEADLINE` and `demoHeadline` (a demo page the specs make opens with the showcase's own
  `hero`, whatever Home opens with), `LOOK` (the class that tells this site's filled Button, `bg-amber`, from its Text link,
  `text-snow`; the template's are `bg-ink` and `text-green`) and `justThisOne` (this site's "Request a quote" button is on every
  page, so changing its words asks "Change it everywhere?", and a spec about the plain change answers "Just this one").
  `tests/a11y/edit-mode.spec.ts` checks the other page's own headline after "Go to this page", not Home's.
- The a11y specs and Playwright use the preview server (`scripts/preview.mjs`), which now compresses each file once (template
  PR #93) and the run cap is 13 minutes on 3 workers (`playwright.config.ts`); see docs/STATUS.md for the measured time.

## D18. The owner home, the handoff guide and the monthly note (template port, 2026-12-14)

- **What:** the template's three pieces of the owner's side are in the code and, like the rest of the editor (D15), off: the owner home
  (`/owner` with four tiles, the read-only Connections page, `/owner/guide` and `/owner/notes` served from `out/_owner/` behind the
  sign-in, and an "Owner home" button in the editor's Switch page screen), the handoff guide (`src/content/handoff.json`,
  `src/handoff/`, `scripts/handoff/`, `npm run handoff:guide`) and the monthly note (`reports` in `site.config.ts`, `worker/reports/`,
  `worker/counts.ts` and its wiring in the contact Worker, booking and gift card fulfilment, `npm run owner-note`). They are the
  template's files as they are.
- **Different here:**
  - `handoff.json` has `fee: "No charge"`, so the guide shows that in place of the Standard plan's price. `src/handoff/facts.test.ts` reads the
    file with `fee: null` so its plan-price tests still check the template's plans.
  - The guide reads `fixedBrand` and `fixedMenu` (D11, D3): its section "What only Huston Logic changes" names the colors, fonts and logo,
    and the menu. Its cover takes the Dusk colors from `theme.colors` in `site.config.ts` and the logo from `brand.logo`, not
    `brand.json` (which nothing here uses). `scripts/handoff-guide-data.test.mjs` switches both off for its fixture bakery and tests this site's
    own reading in one extra test.
  - The contact page in the guide is `/contact-us` (D1), from `contact.pagePath`.
  - The owner page still wears Dusk (D8): the four tiles and Connections use the same `owner-page.ts` colors.
  - With the editor off no `/owner` exists, `editor.enabled` is false, so `finish-build.mjs` writes no `out/_owner/` and the production
    build is byte for byte what it was before the port (checked against `origin/main`, normalizing only the build id, chunk names and `builtAt`).
    Nothing new reaches visitors. The contact Worker's monthly count only runs when `EDITOR_KV` is bound, which it is not.
  - The guide cover puts a fixed brand's logo on the brand color (`.logo.on-brand` in `src/handoff/guide.ts`): this site's mark is the light one, drawn for Dusk, and is faint on white paper. The guide's screenshot steps tap Home's `home-hero` as well as the template's `hero` (`scripts/handoff-guide.mjs`).
- **Re-apply on a port:** keep `fee`, and keep the fixed-brand reading in `guide-data.mjs`.

## D19. Edit mode build 12 (template port, 2026-12-24)

- **What:** everything the template added from its #99 to #148: Edit mode's builds 11 and 12 (the ask line, tap it and change it, Quick
  changes, hours, days off and announcements, lists on the page, photos and posts, the quick questions, the look check before
  publishing), catalog editing, the editor's call budget, four new library sections, the sample page (`/blocks/sample`) and the tap
  counts. All off (D15). `npm run provision` is left in the template: it makes new client sites and belongs on Huston Logic's computer.
- **The sample page's frame.** `Header`, `HeaderNav`, `Footer`, `Logo` and `directContact` take an optional `own` (a made-up business's
  words and links), as the template's do. With it the menu shows only its links (no "Request a quote"), the logo shows no mark and the
  footer no privacy link. Without it, which is every page of this site, they render exactly as before.
- **The post writer draws links as this site's posts do** (`POST_LOOK.a` in `worker/editor/edit-mode/layers/post.ts` follows
  `src/components/hl/PostBody.tsx`: an amber underline).
- **Unit tests that name the menu or `/contact`** read `SITE.menuInPages` and `CONTACT_PATH` (`edit-mode-rows`, `looks-words`,
  `owner-words-drafts`, `nudges`): a page with no menu entry goes by its title.
- **This site's sections:** `serves` and `itemWord` in six `src/site-blocks/*/definition.ts`, so the editor's job list finds them and names
  an item in plain words. In `src/app/hl.css` a service card's photo and words sit above the link that covers the card, only while the owner
  edits.
- **Specs that read what this site lacks** (a list of questions, a menu in page files, a brand that can change): `ADD_JOB`, `ABOVE_LAST`,
  `HAS_PHOTOS` and a text's `max` in `tests/a11y/edit-sheet-support.ts`, and the `fixedMenu` and `fixedBrand` answers in
  `tests/a11y/taps/scripts.ts` and `ceilings.ts`. `tests/a11y/taps/words-sweep-site.spec.ts` reads every screen on this site's own pages.
- **CI needs five a11y shards** (docs/STATUS.md, "Needs Grant"): the suite no longer fits one 13-minute job.

## D20. Build 13, part A: an owner's change cannot fail a check (template port, 2026-12-27)

- **What:** the template's pull requests #149 to #152 and the shared page scans (`scripts/test-a11y.mjs`). The editor is still off,
  and nothing a visitor gets changes.
- **This site's sections name their region through `labelId`.** The components in `src/components/hl/` take `headingId` for the
  heading and `labelId` for the section's name; `SplitSection` takes both; `ContactBand` keeps its own fixed id and takes `named`.
  `page-hero`, `photo-hero`, `service-hero` and `contact-hero-form` name no region, so their definitions say `noRegion: true`.
  `standard-and-mission` keeps the heading that names it one level down (`standard.heading`), so `regionHeading`
  (`src/blocks/region-heading.ts`) has one line for it; `src/blocks/site-headings.test.ts` checks it.
- **A stopgap: a header that does not stick on phones when the footer is long** (`src/components/layout/Header.tsx`). With a
  business name over 34 letters, an email over 48 or any social link, the header does not stick below 1024px. The rule
  exists only because the scrolled accessibility scan at 390 by 844 counts a footer link under the sticky header as too
  small a target, and the busy owner's longer footer put one there. On a shorter phone today's header already sits over the
  top of the footer at the very end of a page, and that harms nobody. Today's details trigger the rule at no screen size.
  The lasting fix is in the scan (proposed to Grant in the template); when it lands, this rule goes.
  `tests/a11y/menu.a11y.spec.ts` checks that the open menu can be reached at the bottom of a page (a first try, one box
  around the header and the page body, opened the menu off the screen there).
- **The busy owner passes no thank-you page links** (`worker/editor/busy-owner/player.ts`, as `factory.ts` does; D5).
- **`src/lib/seo.test.ts` asks only validity of the page files.** It was this site's own test and pinned the eight page names,
  titles within 60 characters, descriptions under 155 and the copy deck's sentences. Those are gone on purpose (an owner may
  write all of them). The placeholder rule stays: no live page's title or description, and not the thank-you page's, holds
  `[[`. The file is on the list in `src/content/no-content-pins.test.ts` with that reason. The thank-you page's own
  description is still held to the deck where the deck is present.
- **`tests/site-snapshot/`** is this site's content as it was when last taken. After a change to content by a developer, or a port,
  run `npm run snapshot:site` and commit it.
- **Re-apply on a port:** `player.ts`, the `labelId` lines, the four `noRegion` lines, the line in `region-heading.ts` and its test, the header stopgap, `tests/a11y/menu.a11y.spec.ts`, `seo.test.ts`, the fixture post's link, then
  `npm run snapshot:site`.

## D21. The template after build 13, part A: ask for anything, the taps, Build it for me (port, 2026-12-29)

- **What:** the template up to its phone copy of an uploaded photo and the fixes after it. The editor is still off, and a
  visitor's pages are the same (18 screenshots identical; a shared script grew by about 3 KB, the new marks in words).
- **Build it for me is off:** `editor.editMode.ai.bigAsks.perMonth` is 0 (the template ships 2), because the editor is off.
  Its workflow files in `docs/proposals/big-ask-files/` are kept as proposals and nothing is copied into `.github/`.
- **No accent mark.** `src/brand/second-voice.ts` says `HAS_SECOND_VOICE = false`: this brand has one typeface. The tests
  that listed the accent mark read that flag (`validate`, `fields`, `edit-mode-format`, `edit-mode-build10-look`,
  `suggest-acceptance`), as does `tests/a11y/taps/words-sweep.spec.ts`.
- **This site's sections and buttons.** Seventeen take a row of buttons; the home hero, the contact band and the contact page
  say why not. The home hero's and the contact band's own buttons can be taken out. With no buttons added, a page's markup is
  as it was.
- **Phone copies.** The home hero, photo hero and service hero photos have `phoneCopy: true`. The home hero offers an
  uploaded photo's copy to phones only, since a photo this site lists no copies of has no wider one.
- **Long text in this site's own sections takes the one-line marks only** (no lists or new lines): none of them was made a
  paragraph field.
- **Tests adapted for the menu and `/contact`:** tests that change a menu branch on `SITE.menuInPages` and expect the
  refusal; the fake AI and `tests/asks/` use `CONTACT_PATH`; the hand-written answer for one case has this page's field ids.
- **`CLAUDE.md` is this site's own.** The template's new lines under its "Commands" were not taken.
- **Re-apply on a port:** `second-voice.ts`, `bigAsks`, the `buttons` lines and `buttonsUnder` calls, the three `phoneCopy`
  flags with the home hero's `uploadedCopy`, the two optional actions, and the adapted tests.
- **The offer section's two buttons stay stacked** beside its words at every width from 900 px (`OfferBlock.tsx`; the template
  sets them side by side from 1280). In this typeface that left the words under 360 px. No page here uses the section.
- **Browser specs adapted:** where pages are listed, this site's contact page goes by its title (`CONTACT_NAME`), and the
  sample's "Your menu" says the menu is set by Huston Logic (`try-it-first-owners.spec.ts`).
- **A headline allows one mark here** (no second voice), so its card shows **Bold** itself and no **Format** button;
  `first-owners-cases.ts` presses that one.
