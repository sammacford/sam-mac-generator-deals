// Sam Mac Generator Deals — catalog integrity guard suite.
// Pins the store rules from catalog/README.md: cleared sellers only, unique
// records, floored badge math, complete fact set on every card.
// Moved into the site's test suite at scaffold time (WORK-LIST item 3,
// Dec 17, 2026); the catalog/ copy is retained and both run. This copy
// reads the same ../../catalog/deals.json.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const catalog = JSON.parse(readFileSync(join(here, "..", "..", "catalog", "deals.json"), "utf8"));
const records = catalog.records;

// Sellers cleared under Rule #40 (see ../COMPETITOR-STUDY.md bench).
// FactoryPure joins this list only when WORK-LIST item 2 closes its
// affiliate-program check; until then it must NOT appear as a retailer.
const CLEARED_RETAILERS = new Set([
  "Northern Tool + Equipment",
  "Jackery",
  "BLUETTI",
]);

const LANES = new Set([
  "inverter-under-400",
  "dual-fuel",
  "home-backup",
  "whole-house-standby",
  "power-stations",
  "hurricane-prep",
]);

const REQUIRED_FIELDS = [
  "id",
  "name",
  "brand",
  "lane",
  "retailer",
  "url",
  "price",
  "wasPrice",
  "checkedDate",
  "fitsNote",
];

test("catalog parses and records is an array", () => {
  assert.ok(Array.isArray(records));
});

test("every retailer is on the cleared bench", () => {
  for (const r of records) {
    assert.ok(
      CLEARED_RETAILERS.has(r.retailer),
      `record ${r.id}: retailer "${r.retailer}" is not cleared`
    );
  }
});

test("record ids and urls are unique", () => {
  const ids = new Set();
  const urls = new Set();
  for (const r of records) {
    assert.ok(!ids.has(r.id), `duplicate id ${r.id}`);
    assert.ok(!urls.has(r.url), `duplicate url ${r.url}`);
    ids.add(r.id);
    urls.add(r.url);
  }
});

test("every record carries the full fact set", () => {
  for (const r of records) {
    for (const f of REQUIRED_FIELDS) {
      assert.ok(r[f] !== undefined && r[f] !== "", `record ${r.id}: missing ${f}`);
    }
    assert.ok(LANES.has(r.lane), `record ${r.id}: unknown lane "${r.lane}"`);
    assert.match(
      r.checkedDate,
      /^\d{4}-\d{2}-\d{2}$/,
      `record ${r.id}: checkedDate must be YYYY-MM-DD`
    );
  }
});

test("badge math is honest: price below wasPrice, discount floors correctly", () => {
  for (const r of records) {
    assert.ok(typeof r.price === "number" && r.price > 0, `record ${r.id}: bad price`);
    assert.ok(
      typeof r.wasPrice === "number" && r.wasPrice > r.price,
      `record ${r.id}: wasPrice must exceed price`
    );
    const badge = Math.floor((1 - r.price / r.wasPrice) * 100);
    assert.ok(badge >= 1 && badge <= 90, `record ${r.id}: badge ${badge}% out of range`);
  }
});
