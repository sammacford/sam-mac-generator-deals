// Sam Mac Generator Deals — catalog access + card math.
// Single source of truth: ../../catalog/deals.json (schema in catalog/README.md).

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));

export const LANES = [
  { slug: "inverter-under-400", title: "Inverter Under $400" },
  { slug: "dual-fuel", title: "Dual-Fuel" },
  { slug: "home-backup", title: "Home Backup" },
  { slug: "whole-house-standby", title: "Whole-House Standby" },
  { slug: "power-stations", title: "Power Stations" },
  { slug: "hurricane-prep", title: "Hurricane Prep Essentials" },
];

// Lanes whose machines burn fuel and produce exhaust. Every card in these
// lanes carries the carbon-monoxide safety line (WORK-LIST item 5).
export const FUEL_LANES = new Set([
  "inverter-under-400",
  "dual-fuel",
  "home-backup",
  "whole-house-standby",
  "hurricane-prep",
]);

export const CO_SAFETY_LINE =
  "Safety: a fuel-burning generator makes carbon monoxide, an odorless gas that can kill. Run it outdoors only, well away from windows, doors and vents — never in a garage, porch or inside the home.";

export function loadCatalog() {
  const raw = readFileSync(join(here, "..", "..", "catalog", "deals.json"), "utf8");
  return JSON.parse(raw);
}

export function loadSocials() {
  const raw = readFileSync(join(here, "..", "data", "socials.json"), "utf8");
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed.socials) ? parsed.socials : [];
}

// Badge math is floored, computed from the two verified prices — never stored.
export function percentOff(record) {
  return Math.floor((1 - record.price / record.wasPrice) * 100);
}

export function recordsForLane(records, slug) {
  return records.filter((r) => r.lane === slug);
}

export function formatPrice(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
