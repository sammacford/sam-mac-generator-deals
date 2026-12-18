# Sam Mac Generator Deals — Catalog

**State (Dec 17, 2026): 4 verified records — first batch, partial.** All 4 are BLUETTI power stations, each price + regular price read on BLUETTI's own product page on 2026-12-17. The lane floors (each lane ≥10, shelf 100+) are NOT met yet; the set-aside list of products whose pages did not expose a verifiable regular price (or were sold out / stale) lives in `../WORK-LIST.md` item 4. No record enters this file until it is click-verified at card price on a cleared retailer's own page (see `../COMPETITOR-STUDY.md` for the bench and `../WORK-LIST.md` item 4 for the first batch).

## Record schema

Each entry in `deals.json` → `records`:

| Field | Meaning |
|---|---|
| `id` | Unique record id (stable, never reused) |
| `name` | Product name as the retailer lists it |
| `brand` | Manufacturer brand (e.g. Champion, Generac, Jackery, BLUETTI, Westinghouse, WEN) |
| `lane` | One of the six store lanes: `inverter-under-400`, `dual-fuel`, `home-backup`, `whole-house-standby`, `power-stations`, `hurricane-prep` |
| `retailer` | The CLEARED seller the card links to (the bar judges the seller, not the brand) |
| `url` | The retailer's own product page — the exact page the price was verified on |
| `price` | Verified current price (number, USD) |
| `wasPrice` | Verified regular price (number, USD) — the % off badge is computed floored from these two, never stored rounded |
| `checkedDate` | Date the price was click-verified, `YYYY-MM-DD` |
| `fitsNote` | Short plain-English "who this fits" line, factual only |

## Sourcing rules (Sam's, non-negotiable)

- **Cleared sellers only** (COMPETITOR-STUDY.md bench): Northern Tool + Equipment · Jackery (brand-direct) · BLUETTI US (brand-direct) · FactoryPure *(only after its affiliate-program check closes — WORK-LIST item 2)*.
- A brand is never the seller test: Generac, EcoFlow, and Anker products may appear ONLY when the `retailer` is a cleared seller — their own direct stores fail the bar.
- **Never sources:** Power Equipment Direct, Electric Generators Direct, Norwall, Generator Supercenter, AP Electric, Acme Tools, Blain's Farm & Fleet, Tractor Supply, Costco, Home Depot, Lowe's, Best Buy, Amazon (unverifiable).
- Every price is click-verified at card price before the record displays; the daily 10 AM price-accuracy fleet re-verifies once the store is live.
- The count never drops: a verified failure is replaced one-for-one from the verified backlog in the same pass.
- No invented prices, no fake scarcity, no "verified by hand" language.

## Guard suite

`catalog-integrity.test.mjs` pins: cleared-bench-only retailers, unique ids/URLs, floored badge math, required fields on every record, valid lanes, and a parseable check date on every record. Run: `node --test catalog-integrity.test.mjs` from this folder. It runs green on the empty catalog and must stay green on every batch.
