# Dylan's feedback on the preview (Dec 11, 2026)

Site change run (docs/PROCESS.md rules 5, 6, 8; the brief's rule 18: finished only when every required check is green).
One branch `feat/dylan-feedback`, one PR. Built inline with superpowers:executing-plans; Haiku reads and searches.
The brief is approved; where it changes copy, the brief wins. Every copy change is mirrored into the git-ignored
`incoming/sie-site-assets/copy-deck.md` so `src/lib/seo.test.ts` (descriptions verbatim) still passes.

New rule from here on: an amber line drawing never sits on a photo. Drawings stand alone on dusk (About, Contact).

## Task 1. Line drawings

- `src/components/hl/HomeHero.tsx`: drop `HeroDrawing` and the `labels` prop; keep photo, headline, line, button.
  Delete `HeroDrawing.tsx`. `home-hero` definition: remove the `labels` field and example; `HomeHeroBlock.tsx` stops
  passing it; `home.json` loses `labels`.
- `PhotoHero.tsx` and `ServiceHero.tsx`: drop `PageDrawing`. Remove the `drawing` field from the `photo-hero` and
  `service-hero` definitions, their blocks and the four page files.
- `PageDrawing.tsx`: keep only `about` and `contact`; delete `services`, `residential`, `commercial`, `glazing`,
  `PhotoSpan` and the `hl-art-photo` / halo path. About keeps only the I-beam outline (no dimensions, no dashed
  extension lines). Contact keeps beam, two supports and load arrows (no bottom dimension, no extension lines).
- `src/app/hl.css`: delete the hero-only classes (`.hl-ln`, `.hl-thin`, `.hl-lbl`, `.hl-hero-wide` and any other
  `.hl-hero*` rule that only served the drawing), `.hl-art-photo`, `.hl-art-halo`, `.hl-draw-push` and unused
  `draw-at-*` delays or dash classes. Keep what the remaining two drawings and the hero layout use.
- Update the STYLE-GUIDE §5, §6 and §9 text and AGENTS.md "Motion rules" (home's focal animation is gone).
- Grep for every removed name; no test expects a removed drawing (scout found none).

## Task 2. Home copy (`home.json`)

- Hero line and page description: "Structural engineering for homes, low-rise commercial buildings and glazing
  systems in Colorado and Alaska."
- Conditions intro: "Our experience with cold climates, wind and seismic conditions means every project is built to last."
- Remove both figures. Decision: make `figures` optional in `figures-and-reasons` (min 0), and have
  `FiguresAndReasons` render the reasons-only layout when the list is empty: heading in the left column, the two
  reasons beside it (SplitSection-like, deep band), so the band still reads as designed at 390 and 1440. Keep
  `CountUp`/`FigureList` for the block's other uses (showcase example keeps figures).

## Task 3. Services page (`services.json`)

- New hero photo: `incoming/photos/` does not exist, so pick one on unsplash.com or pexels.com under the brief's
  rules (drawing sheets, no faces, masks, hard hats or readable firm name; landscape, 2400 px or wider; free license).
  Look at it first. Make the copies `photo-hero` needs (same sizes as `engineer-plans*`), register it in
  `src/content/photos.ts`, strip metadata (`npm run strip:images`), real alt text, `docs/PHOTO-CREDITS.md`, delete
  `engineer-plans*.jpg` if unused.
- Remove "Tools and codes" (split-text) and "Glazing questions" (split-faq). Keep the dusk/deep alternation in order.
- Step 2: "Scope and quote" / "You get a clear proposal with deliverables, pricing and schedule." (also the
  `how-we-work` definition example).
- Where we work: "Currently serving Colorado and Alaska. Need help in another state? We can seek licensure and handle
  local requirements so your schedule stays intact."

## Tasks 4 to 7. Copy

- Residential, Custom and luxury homes: "Framing and lateral plans calculated to resolve creative architectural designs."
- Commercial overview, second sentence: "From new builds to tenant improvements, our plans are constructable, with clear
  connection details and fast turnaround, so schedules hold and budgets stay in control."
- Glazing: after "What you get", a `split-text`: "What we need to start" / "System type, elevations and spans, project
  location or design pressures, substrate details, and any specified deflection or drift limits."
- About statement ends "... in Colorado and Alaska."
- Thanks message "Your request is in, and Dylan will reply soon." in `contact-fields.ts`, `seo.ts`,
  `forms/contact.json` (leading "Thanks." kept). Showcase form's thanks also loses "two working days".
- Remove the figures example claims from block definitions shown on `/blocks` (48 hours, 10 years). Final grep proves
  no 48-hour, two-business-day or 10-year claim remains; "a decade of hands-on experience" stays.

## Task 8. Footer

- `Footer.tsx`: Services, About, Contact visible; the three service links in a list behind a small toggle button
  beside Services (closed by default, `aria-expanded`, `aria-controls`, 44 px target, chevron). Services stays a link.
- The links stay in the HTML: a small client component (`FooterServices`) renders the list with `hidden` toggled
  only after hydration; without JavaScript the list shows (no hidden content without JS). No layout shift above the
  footer (the footer is last on the page). Update AGENTS.md's client component list and STYLE-GUIDE §7.26.

## Task 9. New logo

- `incoming/Logo/SIE-logo-light (1).svg`: a light mark only (no name text), viewBox 1265.73 x 1369.72, colors
  #ffffff to #e6f0f1, #f2f7f7, #d8e6e9, #91afb8 ... Light on dusk, so no badge. Copy to
  `public/brand/sie-mark-light.svg` unchanged except the file name; `brand.logo` in `site.config.ts`;
  `npm run sync:config`; delete `public/brand/sie-logo.svg` if unused.
- `Logo.tsx`: no hexagon badge; mark sized from the new viewBox; the business name stays as text (the mark has none).
- Regenerate `src/app/icon.svg` (the mark on a dusk square) and `src/app/apple-icon.png` (180 px, same) with a
  scratch script; the OG route draws no logo, so unchanged.
- Measure contrast of the mark's colors on dusk and dusk-deep (3:1 or better) for the PR.
- Update STYLE-GUIDE §6 and SITE-DIFFERENCES (D11) logo text.

## Checks and finish

1. `npm run check:fast` before each commit (one commit per task group); `npm run check` once before the PR.
2. `npm run test:a11y`, `npm run test:lighthouse` once.
3. `npm run report:changes` (every page, since the footer reaches all) at 390 and 1440, before and after.
4. review-code, review-a11y, review-security on the whole branch; design critique from the screenshots (five heroes
   finished without drawings; Services rhythm). Fix findings.
5. PR with "Needs your eyes", copy before/after table, "For Dylan's OK" list, photo link, logo colors, SEO B2/B6/B7.
6. `gh pr merge <n> --auto --squash`; wait until every required check is green.
7. STATUS.md once: settle A2/A7 items, For the master lines, timing table.
