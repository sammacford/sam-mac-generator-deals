// Builds the static site into site/dist/ from the verified catalog.
// Local build only — publishing is Tiffany's step, never the lane's.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { LANES, loadCatalog, loadSocials } from "./src/catalog.mjs";
import { homePage, lanePage, aboutPage } from "./src/render.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, "dist");
mkdirSync(join(dist, "lanes"), { recursive: true });

const catalog = loadCatalog();
const socials = loadSocials();

writeFileSync(join(dist, "index.html"), homePage(catalog, socials));
writeFileSync(join(dist, "about.html"), aboutPage(socials));
for (const lane of LANES) {
  writeFileSync(join(dist, "lanes", `${lane.slug}.html`), lanePage(lane, catalog, socials));
}
console.log(`Built home, about, and ${LANES.length} lane pages from ${catalog.records.length} verified records.`);
