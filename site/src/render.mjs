// Sam Mac Generator Deals — page rendering.
// Structure ONLY, per WORK-LIST item 3. No design/appearance decisions live
// here: item 1 (team design consultation) is Tiffany's step and is still
// outstanding, so pages are plain semantic HTML until that gate runs.

import {
  LANES,
  FUEL_LANES,
  CO_SAFETY_LINE,
  percentOff,
  recordsForLane,
  formatPrice,
} from "./catalog.mjs";

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Deal card component, exactly as prescribed in WORK-LIST item 3:
// name, brand, was/now price, floored % off badge, check date,
// "who this fits" line, cleared-retailer link.
// Fuel-lane cards also carry the carbon-monoxide safety line (item 5).
export function dealCard(record) {
  const badge = percentOff(record);
  const safety = FUEL_LANES.has(record.lane)
    ? `\n    <p class="co-safety">${esc(CO_SAFETY_LINE)}</p>`
    : "";
  return `<article class="deal-card" data-record-id="${esc(record.id)}">
    <h3>${esc(record.name)}</h3>
    <p class="brand">${esc(record.brand)}</p>
    <p class="price"><s>${formatPrice(record.wasPrice)}</s> ${formatPrice(record.price)} <span class="badge">${badge}% off</span></p>
    <p class="checked">Price checked ${esc(record.checkedDate)}</p>
    <p class="fits">${esc(record.fitsNote)}</p>${safety}
    <p class="retailer"><a href="${esc(record.url)}" rel="noopener">See it at ${esc(record.retailer)}</a></p>
  </article>`;
}

// Footer socials registry: renders ONLY verified entries. The registry
// starts empty, so the footer renders no social links at all today.
export function footer(socials) {
  const verified = (socials || []).filter((s) => s && s.verified === true && s.url);
  const links = verified
    .map((s) => `      <li><a href="${esc(s.url)}" rel="noopener">${esc(s.platform)}</a></li>`)
    .join("\n");
  const socialBlock = verified.length
    ? `\n    <ul class="socials">\n${links}\n    </ul>`
    : "";
  return `<footer>${socialBlock}
    <p>Sam Mac Generator Deals — verified generator and backup-power deals.</p>
  </footer>`;
}

function pageShell(title, body, socials) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
</head>
<body>
${body}
${footer(socials)}
</body>
</html>
`;
}

export function homePage(catalog, socials) {
  const doors = LANES.map((lane) => {
    const count = recordsForLane(catalog.records, lane.slug).length;
    return `    <li><a href="lanes/${lane.slug}.html">${esc(lane.title)}</a> (${count} verified deals)</li>`;
  }).join("\n");
  const body = `<header>
    <h1>Sam Mac Generator Deals</h1>
    <p>Verified deals on generators and backup power. Every price is read on the retailer's own page and stamped with the date it was checked.</p>
  </header>
  <nav aria-label="Shop by lane">
    <h2>Shop by lane</h2>
    <ul>
${doors}
    </ul>
  </nav>
  <p><a href="about.html">About — how prices are verified</a></p>`;
  return pageShell("Sam Mac Generator Deals", body, socials);
}

export function lanePage(lane, catalog, socials) {
  const records = recordsForLane(catalog.records, lane.slug);
  const cards = records.length
    ? records.map(dealCard).join("\n")
    : `    <p>No verified deals in this lane yet. Nothing is listed until its price is verified on a cleared retailer's own page.</p>`;
  const body = `<header>
    <h1>${esc(lane.title)}</h1>
    <p><a href="../index.html">Sam Mac Generator Deals</a></p>
  </header>
  <main>
${cards}
  </main>`;
  return pageShell(`${lane.title} — Sam Mac Generator Deals`, body, socials);
}

export function aboutPage(socials) {
  const body = `<header>
    <h1>About — how prices are verified</h1>
    <p><a href="index.html">Sam Mac Generator Deals</a></p>
  </header>
  <main>
    <p>Every deal on this site is sourced only from retailers that passed our clearance bar (a Trustpilot rating of 4.0 or higher and a real affiliate program).</p>
    <p>Before a deal is listed, its current price and its regular price are read on the retailer's own product page. Both prices and the date of that check are shown on the card, and the percent-off badge is calculated from those two prices.</p>
    <p>If a price cannot be verified, the deal is not listed. There are no invented prices and no fake scarcity here.</p>
  </main>`;
  return pageShell("About — Sam Mac Generator Deals", body, socials);
}
