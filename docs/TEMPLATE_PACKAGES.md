# Template packages for the Sketchfront Angular starter

The starter owns content loading, routes, language links, metadata, forms, navigation, the footer and the default
components. An optional **template package** supplies section components, collection list designs, their contracts and
a stylesheet. Selection, the palette overrides and the package format work as in the Next.js and Astro starters.

| Selection | Design |
| --- | --- |
| `default` | The starter's own components and styles |
| `./templates/yoga-studio` | **Yoga Studio** 1.0.0: an arched-photo hero, wide alternating service rows, ruled practice steps, a featured quote, portrait cards and an editorial blog index. The Angular version of the Astro starter's Yoga Studio |

## How it works

```
sketchfront.template.json ─┐
SKETCHFRONT_TEMPLATE ──────┴─▶ scripts/template-selection.mjs ─▶ src/app/templates/selected.ts   (template.ts + palette)
                                 (validates the package and        src/template.css                (its styles.css)
                                  the palette)                            │
                                                                          ▼
                    src/app/templates/active.ts: every package section has a contract, or the build stops
                                                                          │
     sections/registry.ts:  your BY_LAYOUT ▶ package (layout name ▶ mapped variant ▶ section type) ▶ starter variant ▶ type ▶ generic
     collections/index.ts:  your BY_FAMILY ▶ package (families whose entries open on their own page) ▶ the family's contract
     site-page.ts:          <html data-template="<id>">, the CMS palette with local overrides, the appearance control
```

Angular has no build-time module aliases, so the selection is written into two small generated files (git-ignored).
`npm run dev`, `npm run build` and `npm run typecheck` write them first. If you call `ng` yourself, run
`node scripts/template-selection.mjs` before it.

Every section a package draws is followed by the starter's `Extras` (the fields its contract does not list), and a list
section is left out by the contract's `requiresAny`, exactly as with the starter's own components. Section markers read
`data-template="<id>:<key>"`, for example `yoga-studio:features_or_services`.

## Select a template

Add `sketchfront.template.json` in the starter root:

```json
{
  "template": "./templates/yoga-studio"
}
```

| Setting | Source order |
| --- | --- |
| Template | `SKETCHFRONT_TEMPLATE`, then `template` in the file, then `default` |
| Each palette colour | The matching `theme` key, then the snapshot's `settings.colorScheme`, then the starter fallback |
| Appearance | The visitor's Light or Dark choice (packages with the control), then `theme.baseBackground`, then the CMS default, then Light |

Use a project directory (`./templates/<name>`) or an installed package name. Omit `template`, or set it to `"default"`,
for the starter's own components. A missing file means `default`.

While `npm run dev` runs, creating, editing or deleting the file rewrites the selection, and `ng serve` rebuilds;
reload the page if the browser still shows the previous design. Edits to the selected package's files rebuild as usual.
For a one-off preview on another port, without touching the file:

```sh
SKETCHFRONT_TEMPLATE=./templates/yoga-studio npm run dev -- --port 4301
SKETCHFRONT_TEMPLATE=default npm run dev -- --port 4302
```

Open them side by side and compare `/`, `/services/`, `/about/`, `/blog/`, a blog category such as `/blog/events/`,
an entry, `/faq/` and `/contact/`.

## Override the CMS palette locally

Add an optional `theme` object to the same file. It works with every selection, the default included:

```json
{
  "template": "./templates/yoga-studio",
  "theme": {
    "primary": "#315C4C",
    "secondary": "#C58B68",
    "baseBackground": "dark"
  }
}
```

`primary`, `secondary`, `accent`, `neutralGray`, `success`, `warning` and `error` take a three- or six-digit hex colour.
`baseBackground` takes `light` or `dark`. Each omitted value comes from the CMS. An invalid value stops the build with
the reason, for example `sketchfront.template.json: theme.primary must name a supported color and use a hex value`.
CMS fields such as `industryType` describe the site; they never select a template.

A package with `appearanceControl: true` adds a header control: Site default, Light, Dark. The browser remembers the
choice (`localStorage`, key `sketchfront-appearance`); it is applied before the page paints, and Site default clears it.

## Build and check

```sh
npm run build              # writes the selection, then ng build → dist/
npm run check              # every address built, no broken links, no secrets
npm run check:content      # nothing the owner wrote is missing
npm run check:template     # every package in templates/: selected and used, routes and content checks, sparse
                           # content and fallback, palette override, invalid palette, missing contract, default
```

`check:template` builds each case into `.template-builds/<name>/` and leaves a default build in `dist/`. To check a
selection by hand: `SKETCHFRONT_TEMPLATE=./templates/yoga-studio npm run build && npm run check && npm run check:content`.
Use another website with `SKETCHFRONT_SNAPSHOT=<folder>` for the build and `--snapshot <folder>` for the checks.

`npm run contract -- <LayoutName>` also names the selected package's component for that layout and its contract.

## Install, pack or copy

```sh
npm pack ./templates/yoga-studio                                   # sketchfront-angular-yoga-studio-1.0.0.tgz
npm install --save-exact ./sketchfront-angular-yoga-studio-1.0.0.tgz
npm run template:copy -- ./templates/yoga-studio ./templates/my-studio
```

Select an installed package by name: `"template": "@sketchfront/angular-yoga-studio"`. Angular compiles TypeScript
inside the project only, so the selection step copies an installed package's source to `templates/.installed/<name>/`
(git-ignored) and builds it from there. Only use template source you trust: it runs at build time.

`template:copy` copies a package (a directory or an installed name) to a new directory, using npm's file list. Select
the copy to edit its source; give it a new `name` in its `package.json` before you publish it.

## Make a package

```
templates/<name>/
  package.json             "sketchfront": { "framework": "angular", "templateApi": 1, "businessType", "label" }; "files"
  template.ts              export default { id, appearanceControl?, sections?, sectionContracts, collections? }
  section-contracts.json   a contract for every key in sections
  styles.css               the package's styles (loaded only when it is selected)
  sections/*.ts            section components
  collections/*.ts         collection list designs
  README.md
```

- **`template.ts`** satisfies `Template` (`src/app/templates/types.ts`):
  - `id`: written as `<html data-template="…">`. Scope the palette rules in `styles.css` to it.
  - `sections`: components by the key they replace: a layout name (`FeaturesStyle13`), a mapped variant
    (`features_or_services/rows`) or a section type (`features_or_services`). A type key covers every layout of that
    type, so the package works on any website.
  - `sectionContracts`: the same format as `src/app/components/sections/contracts.json`.
  - `collections`: list designs by family (`blog`, `services`; `""` for a collection without one). Only families whose
    entries open on their own page use them; inline FAQ and testimonial collections stay with the starter.
  - `appearanceControl`: adds the header's Light/Dark control.
  - `adaptiveNav`: shows the menu as one row only when it fits beside the brand, else the menu button. The starter
    measures it in the browser (`src/app/templates/adaptive-nav.ts`) and sets `<header data-nav-layout="wide" | "compact">`; style
    both in `styles.css` (see Yoga Studio's), with a fixed-width fallback for the moment before the script runs.
- **Import only from `@sketchfront/angular`** (`src/app/templates/api.ts`): `ContentHelpers`, `RichPipe`, `entryAddress`
  and the types `Json`, `SiteView`, `Template`, `SectionContract`. Then the package works in every starter with
  template API 1.
- **Components** follow the starter's rules (AGENTS.md): standalone, `extends ContentHelpers`, inputs `section` and
  `site` (collections: `entries`, `site`, `kind`), `host: { style: 'display: contents' }`, the small parts written out
  with the starter's markup and class names, the owner's HTML only through `| rich`.
- **Contracts** list exactly what a component shows. A field left out is shown below it by `Extras`; never hide one
  with CSS. List sections need `requiresAny`.
- Follow the [template guide](TEMPLATE_GUIDE.md): no business text, the content's order, empty left out, light and
  dark, 360 px and desktop, every item count, reduced motion, decorative SVGs `aria-hidden`.
- Run `npm run typecheck` and `npm run check:template`, and look at it with `npm run dev` (no hydration warnings in
  the console).
