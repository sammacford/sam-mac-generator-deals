# Sam Mac Generator Deals — site scaffold (WORK-LIST item 3)

Local code only. Built Dec 17, 2026 in this lane folder, per the CODE FIRST rule — never inside Lovable.

**Item 1 (team design consultation) is still outstanding and is Tiffany's step.** This scaffold implements only what item 3 prescribes — structure, the deal card component, the About page, and the verified-only socials registry. It makes no design or appearance decisions; pages are plain semantic HTML until the team gate runs.

## Structure

- `build.mjs` — renders `dist/` from `../catalog/deals.json` (the single source of truth).
- `src/catalog.mjs` — the six lanes, floored badge math, the CO safety line, catalog + socials loading.
- `src/render.mjs` — home (six lane doors first), six lane pages, deal card (name, brand, was/now price, floored % off badge, check date, "who this fits" line, cleared-retailer link; CO safety line on fuel-lane cards), About (how prices are verified), footer (renders only verified socials; registry in `data/socials.json` starts empty).
- `content/sizing-and-safety.md` — WORK-LIST item 5 content, sourced per section.
- `tests/` — the catalog-integrity guard suite (moved here from `catalog/` at scaffold time; the catalog copy is retained and both run) plus the site tests.

## Run

```
npm test        # guard suite + site tests
npm run build   # writes dist/
```

The GitHub repo under sammacford is created at scaffold time by Tiffany (CODE FIRST rule) — not done by this lane; local commits only. Publishing is Tiffany's step.
