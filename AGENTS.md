# Instructions for AI agents: the Sketchfront Angular starter

This project builds a Sketchfront website as a static Angular site (prerendered, then hydrated) from its content (Sketchfront is the headless CMS).
You will most often be asked to **design templates**: a section design, a page or collection layout. Read
`docs/TEMPLATE_GUIDE.md` before you start; it is the rulebook. `README.md` explains the project.

## Never

- Never write business text into a component: no slogans, headings, labels, names, numbers, claims or sample content.
  Every visible word comes from the content; a component adds layout, neutral decoration and the few interface words
  that exist already.
- Never drop content. If your component does not show a field, leave it out of its contract: `Extras` shows it. Do not
  hide it with CSS.
- Never invent content for empty fields or lists; never change the content's order.
- Never read the content key in a component, a service or anything the browser bundle imports (Angular would put it
  into the pages), never fetch the content API from the browser. Only `scripts/fetch-snapshot.mjs` reads
  `SKETCHFRONT_CONTENT_KEY`.
- Never read `snapshot/` in a component: components run in the browser too. Everything a page needs is gathered at
  build time in `src/server/view.ts` (the page's `View`, provided as `VIEW_LOADER` in `app.config.server.ts` only and
  handed to the browser with TransferState); add what a new component needs there.
- Never add a server feature (`outputMode: 'server'`, an Express server, `RenderMode.Server`) without being asked: the
  starter is a static site; every address is prerendered (`app.routes.server.ts`).
- Never edit or commit `snapshot/`.

## Always

- Register a new section component in `src/app/components/sections/registry.ts` (`BY_TYPE`; for one of the website's
  layouts `BY_LAYOUT`; for a family of layouts a variant in `BY_VARIANT`, mapped in
  `src/app/components/sections/variants.json`) **and** give it a contract under the same key in
  `src/app/components/sections/contracts.json`: what it shows (`section`, `items`) and, for a list section,
  `requiresAny`. The build stops without one.
- A section component is a standalone component that `extends ContentHelpers` (`src/app/helpers.ts`), with the inputs
  `section = input.required<Json>()` and `site = input.required<SiteView>()`, and `host: { style: 'display: contents' }`.
- Angular wraps every component in an element of its own, which the styles do not expect: the small parts (heading,
  formatted text, buttons, facts, photo, card) are written out in each template, the same markup as the other
  starters' parts (copy it from a section component). Use the helpers `text`, `plain`, `image`, `has`, `shown`,
  `pageHref`, `safeHtml`, `buttons()`, `facts()`; show the owner's HTML only as `[innerHTML]="value | rich"`.
- Pages are prerendered, then hydrated: the same markup must come out on the server and in the browser (no
  `Date.now()`, random ids or browser-only values in the first render; `afterNextRender` for the rest). Keep the page
  complete before the scripts run (see `tabs-section.ts`).
- Use the theme's CSS variables, check light and dark, phone (360 px) and desktop, every item count, with and without
  photos.

## Workflow

1. Read `docs/TEMPLATE_GUIDE.md`, then the content you design for: `snapshot/<lang>/page/sections/<id>.json` and
   `snapshot/<lang>/page/section/<id>.json`.
2. List the fields the section type carries (guide, section 3) and look up Sketchfront's own design you are designing
   for: `npm run contract -- <LayoutName>`. Then decide where each field goes.
3. Write the component, register it, write its contract.
4. Check:

   ```bash
   npm run typecheck
   npm run build                       # SKETCHFRONT_SNAPSHOT=<folder> for another website
   npm run check
   npm run check:content               # --snapshot <folder> for another website
   ```

5. Look at it: `npm run dev`, phone and desktop, light and dark, and the browser console (no hydration warnings).

## Page and collection layouts

- A page layout's contract (`pages`: how its entries and sub-pages are shown) and a collection family's (`collections`:
  its list design, whether entries open or show in place) are data, next to the section contracts
  (`src/app/components/routes/contracts.json`). A new page layout or family gets its entry there; never leave a page's
  entries, sub-pages or a collection's entries out.

## Done means

- Typecheck, build, `check` and `check:content` pass with no "missing" lines, on at least two websites.
- No business text added; the contract is true; the guide's checklist (section 10) is met.
- Report what changed, which websites you checked, and the notes `check:content` gave.

## Pitfalls seen before

- `logo_clouds_stats` may carry its figures in `textGroups` (facts), not items.
- Steps, questions and projects have item subtitles; show them.
- A list section without items (testimonials) is left out by its contract (`requiresAny`), not shown empty.
- Texts for one business ("care", "pets") in a starter component.
- Angular renders `{{ value }}` as text: the owner's HTML needs `[innerHTML]="… | rich"`.
- A new component as an element (`<sf-…>`) between a parent and its children breaks selectors such as
  `.section + .section` or `p:last-child`: write the markup out instead, or use an attribute selector (`section[sfSection]`).
- `angular.json` has `outputMode: 'static'`: the pages to prerender come from `app.routes.server.ts` (by depth), not
  from a routes file.
