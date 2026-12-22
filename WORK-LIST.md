# Sam Mac Generator Deals — WORK-LIST

**Lane opened:** Dec 16, 2026 (Sam's order: "Do every single website. Stop leaving websites out.")
**Store:** #29 in Sam's Rule #8 build order · income rank #10 of 25 (Nov 21, 2026) · renamed by Sam from "Storm & Power Deals" to "Sam Mac Generator Deals" Nov 21, 2026
**State at lane open:** NEVER BUILT — concept only (Nov 15, 2026). No code, no domain, no socials, no catalog. This list is the build.
**Timing target:** shelf full and verified ahead of hurricane season (June 1, 2027).
**Rules that govern every item:** cleared sources only (COMPETITOR-STUDY.md bench) · every price click-verified at card price with the check date on the card · count never drops (verified failures replaced one-for-one) · no invented prices, no fake scarcity · pictures are Chad's (team-gated) — the lane creates none · workers build + commit only; publishes serialize through Tiffany · the Premium Finish gate runs centrally, one site at a time, in Top-20 order — this lane stops at the gate and reports to Tiffany.

---

## Item 0 — First run: competitor study + bench + this list + catalog scaffold ✅ DONE (Dec 16, 2026)
- COMPETITOR-STUDY.md written (top five studied; the category's biggest specialists FAIL Sam's 4.0+ Trustpilot bar and are competitors only, never sources).
- Cleared bench established: FactoryPure 4.8 (program UNVERIFIED — item 2) · Northern Tool 4.2 + CJ Affiliate ~3% · Jackery 4.3 + program ≥5% · BLUETTI US 4.5 + program up to 10% · Champion Power Equipment 4.7 (brand to feature via cleared retailers; direct program check CLOSED Dec 16, 2026 — none exists).
- Catalog scaffold built at `catalog/`: honestly-empty `deals.json` (0 records), README (schema + sourcing rules), `catalog-integrity.test.mjs` guard suite — run and recorded in the lane's first-run summary.

## Item 1 — Team design consultation (Tiffany's step, before any designing) — ⏳ STILL OUTSTANDING (recorded Dec 17, 2026)
- Per Sam's standing rule, the design goes to the team (ChatGPT + Claude + Gemini) BEFORE designing starts: store concept, the six lanes (Inverter Under $400 · Dual-Fuel · Home Backup · Whole-House Standby · Power Stations · Hurricane Prep Essentials), Houston storm-season framing, phone-first.
- Chad creates all pictures (covers show a person using the product, per store rules); the team judges; nothing reaches Sam before the gate.
- **Status Dec 17, 2026: NOT DONE — this is Tiffany's step and remains outstanding.** The item-3 scaffold was built to the item-3 prescription only (structure + components, plain semantic HTML) and makes no design/appearance decisions; appearance waits on this gate.

## Item 2 — Bench confirmation pass (Rule #40 completion) — ✅ DONE (Dec 17, 2026; full record: BENCH-CONFIRMATION-2026-12-16.md)
- ✅ **BLUETTI direct Trustpilot re-read — DONE Dec 17, 2026:** Trustpilot's own bluettipower.com profile read fresh at build start: **TrustScore 4.5 stars, 769 reviews** (displayed average 4.4 in some extracts) — the 4.5 rating still holds, above the 4.0 bar. BLUETTI stays on the bench. (BENCH-CONFIRMATION §6.) The only piece of item 2 that remains open anywhere is the FactoryPure direct inquiry, a Tiffany/Sam application-batch step; FactoryPure stays OFF the sourcing bench until it answers.
- ✅ **Champion Power Equipment direct program: CLOSED — none exists.** The online "Champion affiliate" listings are the apparel brand; Champion PE advertises a dealer program only. Champion stays a brand featured via cleared retailers.
- ✅ **BLUETTI tiers resolved on the published record:** Awin's own merchant profile states tiered **5–10%**, 30-day cookie; other networks sit at a flat 5% base. Application route: **Awin**; the approved tier at application governs the final number.
- ✅ **Jackery best route identified:** program on Awin / Impact / CJ / AvantLink; **Awin US publishes 5–10%** (30-day cookie) — apply there first; the approved offer governs.
- ✅ **Trustpilot re-verified (Dec 16, 2026):** FactoryPure **4.8 (2,447)** read live · Northern Tool **4.2 (1,328)** · Jackery **4.3 (1,205)** · Champion **4.7 (109–111)** — all unchanged, all pass. BLUETTI US **4.5 (762)** held at its Nov 2026 reading (two independent checks); ⚠️ a fresh direct Trustpilot read of bluettipower.com is still owed at build start — never silently assumed.
- 🟡 **FactoryPure program: public research EXHAUSTED, still unverified.** Two passes found no program, no network listing, no affiliate link on factorypure.com. It closes only via a **direct inquiry in the affiliate application batch** (Tiffany/Sam step — the lane never cold-contacts retailers). **Until it answers, FactoryPure is off the item-4 sourcing bench** (Northern Tool, Jackery, BLUETTI carry the first batch).
- Affiliate APPLICATIONS themselves ride Sam's standing application flow (Tiffany/Sam step) — the lane prepares the list, never applies. Application list from this pass: BLUETTI via Awin · Jackery via Awin · Northern Tool via CJ (already known) · FactoryPure direct inquiry.

## Item 3 — Site scaffold in code (CODE FIRST) — ✅ DONE locally (Dec 17, 2026)
- GitHub repo under sammacford created at scaffold time (Tiffany step, per the CODE FIRST rule); site built in our own code, never inside Lovable; Lovable, if used at all, is landlord only. — **Repo creation NOT done by the lane (Tiffany's step, still outstanding); local code + local commits only.**
- Structure: home (lane doors first), six lane pages, deal card component (name, brand, was/now price, floored % off badge, check date, "who this fits" line, cleared-retailer link), About (how prices are verified), footer with socials registry (verified-only, starts empty — same pattern as the other store lanes).
- Catalog-integrity guard suite from `catalog/` moves into the repo and runs in its test suite from the first commit.
- **Built Dec 17, 2026 at `site/`:** `src/catalog.mjs` (six lanes, floored badge math, CO safety line), `src/render.mjs` (home with the six lane doors first, six lane pages, the deal card exactly as prescribed, About, footer rendering only verified socials), `data/socials.json` (registry starts EMPTY), `build.mjs` (renders `dist/` — home, about, 6 lane pages — from `catalog/deals.json`). Guard suite moved into `site/tests/` (catalog copy retained; both run). **Tests: catalog suite 5/5 in `catalog/` and 11/11 in `site/` (guard + site tests), all green; build verified.** No design/appearance decisions were made — item 1 is still outstanding (above).

## Item 4 — First verified catalog batch — 🟡 PARTIAL, honestly counted (Dec 17, 2026)
- Source the first batch ONLY from cleared sources (Northern Tool, Jackery, BLUETTI at clearance; FactoryPure once item 2 clears its program).
- Every record click-verified at card price through Tiffany's browser pass before it displays; check date stamped per record.
- Lane floors for the first full shelf (lane-set, honest minimums — never lowered silently): each of the six lanes ≥ 10 records before the store is called stocked; total first shelf target 100+ verified deals.
- A 429 from the fetch service is a HARD STOP for that pass — records go on a named set-aside list, never guessed, and the daily 10 AM fleet / next pass owns the catch-up.
- **Batch landed Dec 17, 2026: 4 verified records, all BLUETTI, all Power Stations lane, all checkedDate 2026-12-17** — AC180 ($499 / was $549) · AC200L ($1,099 / was $1,999) · AC60 ($599 / was $699) · Elite 100 V2 + 200W Solar Kit ($699 / was $729). Each price pair was read on BLUETTI's own product page this pass. Guard suite green (5/5) on the batch. **Per-lane counts: power-stations 4 · inverter-under-400 0 · dual-fuel 0 · home-backup 0 · whole-house-standby 0 · hurricane-prep 0. Total 4 — the floors (≥10/lane, 100+ shelf) are NOT met and are not lowered; the store is not stocked yet.**
- **Why so few — the wasPrice rule did its job:** the schema requires a verified regular price alongside the current price. In this pass's page fetches, only BLUETTI product pages exposed both prices in the fetched page. No 429/rate-limit was hit on any source.
- **SET-ASIDE LIST — "no-verifiable-regular-price" (named Dec 17, 2026; owned by the next pass / daily 10 AM fleet once live):** Northern Tool products whose pages were read and showed current price only, no regular price — WEN 56250i ($374.99), WEN 56125i ($397.99), WEN 56250iX ($395.00), A-iPower GXS1700i ($329.99), Sportsman GEN1000I ($249.99), Powermate P0080501 ($369.99), Champion 200962 ($729.99), Champion 201183 ($585.00), Champion 201505 ($984.99), Champion 201297 ($689.99), Champion 201120 ($1,099.99), Champion 200977 ($699.99), Champion 201254 ($839.99), Champion 201417 ($1,999.00) — these need Tiffany's live-browser pass (Northern Tool renders prices client-side; see COMPETITOR-STUDY #4) before any can be carded. Jackery Explorer 1000 v2 ($559), Explorer 2000 v2 ($999), Explorer 100D ($119) — current price verified on Jackery's own pages, no regular price shown there. BLUETTI Elite 300 ($1,299), Elite 200 V2 ($949), Elite 30 V2 ($289.99), 200W Portable Solar Panel ($399) — same reason.
- **SET-ASIDE LIST — "sold-out-or-stale" (named Dec 17, 2026):** BLUETTI AC70P ($479 / was $699 — page marked the model sold out at check) · BLUETTI EB3A (discontinued, sold out) · BLUETTI Apex 300 ($1,499 / was $1,699 — only a stale Nov 19, 2026 crawl of the page was available this pass, not a fresh read). None carded; re-check next pass.

## Item 5 — Sizing & safety content (the trust layer) — ✅ DONE (Dec 17, 2026)
- Plain-English sizing guide per lane (what a 2,000W inverter actually runs; dual-fuel trade-offs; standby vs portable) — factual, sourced from manufacturer specs on the cleared retailers' own pages, no invented claims.
- Safety floor on every standby/portable card: carbon-monoxide warning line (generators outdoors only) — stated plainly, never buried.
- **Written Dec 17, 2026 at `site/content/sizing-and-safety.md`:** one sourced section per lane (surge vs rated watts; inverter THD figures from the WEN 56250i listing; dual-fuel gas-vs-propane ratings from Champion's 201505 listing; standby automatic-start / LP-vs-NG ratings from Generac's Northern Tool listings; the runtime formula BLUETTI prints on its own pages), nine cited source pages, and the safety floor. The CO line is also built into the deal-card component for every fuel lane (`site/src/catalog.mjs` CO_SAFETY_LINE) and pinned by a site test.

## Item 6 — Domain (Sam/Tiffany step)
- Candidate name on record: sammacgeneratordeals.com — availability NOT verified this run (no registry check completed); re-verify at purchase time. Purchase is a Sam/Tiffany step at GoDaddy only; the lane invents no address and links nothing until the domain is live.

## Item 7 — Socials foundation + accounts (Tiffany live steps)
- Verified-only socials registry in code (starts empty, footer auto-renders on a verified entry) — built with item 3.
- Brand accounts (Facebook Page, Instagram, Pinterest) are created/verified by Tiffany; the lane prepares names/copy only. Candidate brand name: "Sam Mac Generator Deals".

## Item 8 — Sam Mac Savings card
- When the store is stocked and verified: the store's card lands on Sam Mac Savings (link straight to the store's own site per the Savings link rule — never a Lovable address), with current deal/brand counts from the verified catalog.

## Item 9 — Finish pass
- Every control clicked on phone + desktop; every price re-verified fresh; counts on the site match the catalog exactly; About claims true of the shelf that day (no "re-checked daily" copy until the daily fleet actually covers the store).

## Item 10 — PREMIUM FINISH GATE (last; sequenced through Tiffany)
- Per Sam's Premium Finish Rule (Dec 16, 2026): when the build list is done, the lane STOPS and reports to Tiffany. The premium test runs centrally, one website at a time, in order — the team (ChatGPT, Claude, Gemini) is asked "does the website look premium?" and the work continues until the group ranks it #1 among the top five in its category. The lane does not run its own premium test out of turn.

---

## Sam-only items on record
- Domain purchase (item 6) — Sam/Tiffany step.
- Affiliate applications (item 2 output feeds them) — Sam's standing flow.
- Nothing else on this list waits on Sam; blockers report to Tiffany only.

---

## List-end state (Dec 17, 2026 lane run — where this lane stops)

Done by this lane: item 0 ✅ (prior) · item 2 ✅ (BLUETTI re-read landed; §6 of BENCH-CONFIRMATION) · item 3 ✅ locally (scaffold + guard suite in site tests, 11/11 green) · item 4 🟡 partial (4 verified records, Power Stations only; floors not met; two named set-aside lists above own the catch-up) · item 5 ✅ (sizing & safety content, sourced).

Remaining, with owners:
- **Item 1 — team design consultation: Tiffany's step, still outstanding.** No design work starts before it.
- **Item 3 remainder — GitHub repo under sammacford: Tiffany's step.** Local code + local commits only until then; no push, no publish by the lane.
- **Item 4 remainder — the two set-aside lists + the road to ≥10/lane and 100+:** next catalog pass (lane/Tiffany browser pass for Northern Tool's client-side prices; daily 10 AM fleet once the store is live).
- **Item 6 — domain (sammacgeneratordeals.com, availability unverified): Sam/Tiffany step.**
- **Item 7 — brand accounts (Facebook Page, Instagram, Pinterest): Tiffany live steps.** The verified-only registry is built and empty.
- **Item 8 — Sam Mac Savings card: later step, when the store is stocked and verified** (it is not stocked yet — 4 records).
- **Item 9 — finish pass: after the shelf is stocked** (every control clicked, prices re-verified fresh, counts matched).
- **Item 10 — PREMIUM FINISH GATE: Tiffany's, centrally sequenced.** This lane stops here and reports to Tiffany, per the list's own rule.

---

## Update — Dec 22, 2026: GitHub repo connected and codebase pushed (Sam's explicit go-ahead)

- **Owner approval on record:** the codebase sat behind the execution-risk gate (same pattern as the Dec 13 / Dec 18, 2026 cloned-store-repo approvals). On Dec 22, 2026 at 2:53 PM CT, Sam Mac Ford personally approved in this chat, in his own words: **"Yes — process the Generator Deals codebase."** The gate condition is satisfied; processing proceeded on that word.
- **Repo created:** https://github.com/sammacford/sam-mac-generator-deals (public, under Sam's account, matching the portfolio pattern). Item 3's remainder ("GitHub repo under sammacford") is now CLOSED.
- **Push verified:** local HEAD `de17abf` pushed to `master`; `git ls-remote origin HEAD` = `de17abf1d5d1d6134d044d5f394eb6e4e690ace6` — remote HEAD = local HEAD, exact match.
- **Catalog state (unchanged by this pass):** `catalog/deals.json` holds the **4 verified BLUETTI records** from the Dec 17, 2026 batch (all Power Stations lane, checkedDate 2026-12-17) — AC180 ($499 / was $549) · AC200L ($1,099 / was $1,999) · AC60 ($599 / was $699) · Elite 100 V2 + 200W Solar Kit ($699 / was $729). Floors (≥10/lane, 100+ shelf) still NOT met; the store is not stocked yet and nothing was published to a live site in this pass.
- **Catalog-integrity check:** `catalog/catalog-integrity.test.mjs` run Dec 22, 2026 — **5/5 pass, 0 fail** (parses, cleared-bench retailers only, unique ids/urls, full fact set, honest badge math).
- **Batch plan reference:** the first verified catalog batch plan stands as prepared in Item 4 above — the 4 landed BLUETTI records plus the two named set-aside catch-up lists (Tier A re-checks: BLUETTI Elite 300 / Elite 200 V2 / Elite 30 V2 / 200W panel / AC70P / Apex 300; Jackery Explorer 1000 v2 / 2000 v2 / 100D) on the road to ≥10 per lane. Next catalog pass works from those lists.
- **Still open (unchanged owners):** item 1 team design consultation (Tiffany) · item 4 remainder — set-aside catch-up (lane/Tiffany) · item 6 domain (Sam/Tiffany) · items 7–10 in sequence.
