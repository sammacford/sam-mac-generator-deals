// Sam Mac Generator Deals — site scaffold tests (WORK-LIST item 3).
import { test } from "node:test";
import assert from "node:assert/strict";
import { LANES, CO_SAFETY_LINE, loadCatalog, loadSocials, percentOff } from "../src/catalog.mjs";
import { dealCard, footer, homePage, lanePage } from "../src/render.mjs";

const catalog = loadCatalog();

const sampleFuelRecord = {
  id: "test-dual-fuel",
  name: "Test Dual Fuel Generator",
  brand: "TestBrand",
  lane: "dual-fuel",
  retailer: "Northern Tool + Equipment",
  url: "https://example.invalid/product",
  price: 750,
  wasPrice: 1000,
  checkedDate: "2026-12-17",
  fitsNote: "Fits a test household.",
};

test("six prescribed lanes exist, doors in prescribed order", () => {
  assert.deepEqual(
    LANES.map((l) => l.title),
    [
      "Inverter Under $400",
      "Dual-Fuel",
      "Home Backup",
      "Whole-House Standby",
      "Power Stations",
      "Hurricane Prep Essentials",
    ]
  );
});

test("home page shows the six lane doors first", () => {
  const html = homePage(catalog, []);
  const navStart = html.indexOf("Shop by lane");
  assert.ok(navStart > -1);
  for (const lane of LANES) assert.ok(html.includes(lane.title), lane.title);
});

test("deal card carries the full prescribed fact set with floored badge", () => {
  const html = dealCard(sampleFuelRecord);
  for (const piece of [
    sampleFuelRecord.name,
    sampleFuelRecord.brand,
    "$1,000.00",
    "$750.00",
    "25% off",
    "Price checked 2026-12-17",
    sampleFuelRecord.fitsNote,
    sampleFuelRecord.url,
    sampleFuelRecord.retailer,
  ]) {
    assert.ok(html.includes(piece), `card missing: ${piece}`);
  }
  assert.equal(percentOff({ price: 499, wasPrice: 549 }), 9); // floored, not rounded
});

test("fuel-lane cards carry the carbon-monoxide safety line; power-station cards do not need it", () => {
  assert.ok(dealCard(sampleFuelRecord).includes(CO_SAFETY_LINE));
  const station = { ...sampleFuelRecord, id: "test-station", lane: "power-stations" };
  assert.ok(!dealCard(station).includes(CO_SAFETY_LINE));
});

test("socials registry starts empty and footer renders only verified entries", () => {
  assert.deepEqual(loadSocials(), []);
  assert.ok(!footer([]).includes('class="socials"'));
  const withVerified = footer([
    { platform: "Pinterest", url: "https://example.invalid/pin", verified: true },
    { platform: "Instagram", url: "https://example.invalid/ig", verified: false },
  ]);
  assert.ok(withVerified.includes("Pinterest"));
  assert.ok(!withVerified.includes("Instagram"));
});

test("every catalog record renders on its lane page", () => {
  for (const lane of LANES) {
    const html = lanePage(lane, catalog, []);
    for (const r of catalog.records.filter((x) => x.lane === lane.slug)) {
      assert.ok(html.includes(r.name), `${lane.slug} missing ${r.id}`);
    }
  }
});
