# byeongju.me — Repository Guide

## Scope and site structure

This repository hosts Byeongju Woo's academic website and its related hobby,
writing, and research project pages. Preserve each area's purpose and style.
This is the consolidated agent guide, distilled from the root and cocktail
`CLAUDE.md` files and checked against the implementation. Keep it current when
conventions change; existing CLAUDE files remain as historical/detail references.

| Area | Source | Purpose |
| --- | --- | --- |
| `/` | `src/app/`, `src/components/`, `src/data/` | Academic profile, news, publications, ㅋexperience |
| `/cocktail/` | `public/cocktail/index.html` | Ben's Bar / B2A2: home bar, stock, recipes, visits |
| `/blog/` | `public/blog/` | Research notes and paper reviews |
| `/CAFT/` | `public/CAFT/` | CAFT paper, figures, results, resource links |
| `/CAFT/blog/` | `public/CAFT/blog/index.html` | Behind-the-paper article placeholder |
| `/neurips2026/` | `public/neurips2026/index.html` | Legacy redirect to `/blog/neurips2026/`; preserve hashes |

## Development and deployment

- Main site: Next.js 15, React 19, TypeScript, Tailwind CSS.
- `npm run dev`: local development. `npm run build`: static export to `out/`
  via `output: "export"` in `next.config.ts`.
- `npm run lint` is the existing Next lint script; ESLint configuration is in
  `eslint.config.mjs`. Do not claim checks passed unless actually run.
- Use `npm run build` for export; the legacy `npm run export` script is not
  the configured build workflow. Serve the exported files statically when needed.
- Subsites under `public/` are standalone HTML/CSS/JS, copied into the export;
  they are not React routes. Edit source files, not generated `out/` or `.next/`.
- Pushing `main` triggers `.github/workflows/nextjs.yml`, which builds with
  Node 20 and deploys `out/` to GitHub Pages. Custom domain: `byeongju.me`.
- Commit and push when requested. Stage only task-related files; never stage
  `tsconfig.tsbuildinfo`. Preserve unrelated user changes.
- If adding co-author attribution, identify the actual contributor. The old
  cocktail guide's Claude-specific trailer is not a universal agent identity.

## Main academic site

- Update content in `src/data/aboutme.ts`, `news.ts`, `publication.ts`, and
  `experience.ts`; use the corresponding components for presentation changes.
- `src/app/page.tsx` currently assembles explicit sections: profile/research,
  News, Selected Publications, Work Experience. The profile is a responsive
  photo/info row above the sections, not a sticky two-column sidebar.
- `section-order.ts`, education, ongoing, and portfolio data/components exist,
  but are not currently wired into the home page. Editing those data files alone
  will not add a visible section. Verify imports and rendering first.
- Navigation is in `src/components/navbar.tsx`; preserve home/news/publications
  anchors and links to Blog and Cocktail.
- Bio and research-interest strings contain trusted, authored HTML rendered
  with `dangerouslySetInnerHTML`; preserve valid markup.
- Metadata is assembled in `src/app/layout.tsx` using
  `src/data/title-description.ts` and profile data. Check the actual metadata
  base configuration when changing canonical or social URLs.
- `publication-entry.tsx` highlights both `Byeongju Woo` and `Byungju Woo`.

## Blog and research projects

- Register new posts in `public/blog/index.html`, including category tags and
  working links. Keep post assets with the post or in shared `assets/`.
- Individual paper reviews use the `Paper Review` tag, default to English,
  and use concise, clear bullets. Provide a KR / EN switch above the title
  with equivalent Korean content. Place a direct Paper PDF link immediately
  below the shared title, using the PDF URL instead of an abstract page.
- Start paper reviews with a comparison table against relevant predecessors.
  Include key original paper figures, source attribution, and full-size links.
- Reuse `public/blog/assets/paper-review.css` and `paper-review.js`; existing
  SAM reviews provide examples of the shared review format.
- NeurIPS notes use a `PAPERS` array, Share / Personal tabs, and stable paper
  IDs for deep links. Personal is a display category, not access control.
- CAFT is an independent project page with assets under `public/CAFT/static/`.
  Preserve paper/code/poster/checkpoint links, figure paths, BibTeX, and the
  Nerfies template attribution/license. Do not invent research claims or results.

## Cocktail page

All markup, CSS, recipe data, and behavior live in `public/cocktail/index.html`.
Keep the site's existing English tone and approved drink names.

### News and stock

- Add news newest-first, using dates such as `Nov 18, 2026` and the existing
  concise wording (e.g. `Picked up Crème de Cassis.`).
- Stock categories map to CSS classes: Base Spirits `base`, Liqueurs `liqueur`,
  Juices `juice`, Mixers `mixer`, Syrups `syrup`, Garnish `fruit`.
- `To Buy` is an actual wishlist, not an automatic list of missing ingredients.
- A recipe missing any required stock ingredient has `unstocked` on its menu
  name. Recheck affected recipes after stock changes; remove it only once all
  required ingredients are available. This is maintained manually.

### Recipes and alcohol calculations

- `RECIPES` and `ABV_TABLE` are the calculation sources. Ingredients use
  `{ n: ingredientName, o: ounces }`, with optional `label`, `note`, or `display`.
  `o: 0` excludes garnish or explicitly excluded ingredients from the math.
  `formatOz()` formats fractional amounts.
- Add a new recipe ingredient's confirmed strength to `ABV_TABLE` before use;
  unknown names silently calculate as 0%. Do not guess bottle strength.
  A stock-only addition does not require inventing an ABV value.
- Sweet & Sour Mix is **0% ABV**, confirmed for the user's bottle.
- Conversion: **1 oz = 30 ml**; one **soju = 50 ml at 17% = 8.5 ml alcohol**.
  Soju count = total undiluted ingredient alcohol in ml / 8.5.
- `dilute: true` multiplies raw ABV by **0.8**, normally for Shake/Stir;
  Build/Float/Neat normally use `false`. Preserve intentional existing recipe
  settings unless changing that recipe. Dilution never reduces the soju count.
- Static menu ABV/soju badges duplicate computed values. When changing recipes,
  run `computeRecipe()` and update those badges and ingredient tags together;
  never estimate the numbers. ABV classes: `low` <12%, `mid` 12–25%, `high` >25%.
- Menu `data-recipe` keys and `RECIPES` keys must match one-to-one.
- Recommendations require both `starred: true` and the menu-name `recommended`
  class. A `why` field alone does not imply a star.

### Calendar and booking

- Dates are `YYYY-MM-DD`. Use `BOOKED_DATES` for reservations (uniform label
  `Booked`), `MANUAL_BUSY_DATES` for unavailable dates, and `MANUAL_OPEN_DATES`
  for explicit availability overrides. Avoid contradictory entries.
- Existing precedence: Booked wins; manual Open overrides Busy; otherwise
  Thursdays, manually busy dates, and full booking weeks are Busy.
- `MAX_BOOKINGS_PER_WEEK` is currently 2. Booking weeks run **Saturday–Friday**,
  independently of the displayed Monday–Sunday calendar grid.
- Navigation bounds currently cover September–December 2026; update the
  `MIN_*`/`MAX_*` settings when extending the schedule. Month indices are zero-based.
- Halloween styling is decorative and does not change availability.
- Open dates launch a booking modal; submission uses `emailjs.send` to notify
  the host. Preserve EmailJS behavior, not a replacement `mailto:` flow.
  Its client-side public key is intentional. Do not send real booking requests
  while testing unless explicitly asked.

## Verification

- Review `git diff` and run `git diff --check` for every change.
- For small static content edits, check the changed markup, dates, and links;
  no new test suite is needed. For layout/interaction changes, inspect the
  relevant desktop/mobile views and affected controls.
- For recipe changes, execute the actual calculation functions, compare
  badges, check recipe/menu key parity, recommendation flags, stock status,
  HTML nesting, and JavaScript syntax (`node --check` on extracted scripts).
- For calendar logic changes, verify requested dates and existing precedence,
  Thursday behavior, and Saturday–Friday booking limits without sending mail.
- For Next.js changes, run relevant lint/build checks. Report failures and
  distinguish local verification, successful push, and confirmed deployment.
