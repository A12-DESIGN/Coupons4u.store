/*
  Runs by itself on Cloudflare each time the site is published.
  Reads deals.js and writes the finished site to dist/:
  a page for each store, coupons as plain HTML for search engines, and the sitemap.
*/
"use strict";
const fs = require("fs");
const path = require("path");
const SITE = "https://coupon4u.store";
const OUT = path.join(__dirname, "dist");
const COPY = ["404.html", "config.js", "deals.js", "favicon.svg", "fonts", "home.js", "robots.txt",
  "share.png", "store.js", "style.css", "submit.html", "submit.js", "ticket.js"];

global.window = {};
require("./deals.js");
const deals = window.DEALS;
if (!Array.isArray(deals)) throw new Error("deals.js must set window.DEALS to a list");
deals.forEach((d, i) => {
  if (!d || !d.store || !d.title) throw new Error("Deal number " + (i + 1) + " in deals.js needs a store and a title");
});

const today = new Date().toISOString().slice(0, 10);
const live = deals.filter(d => !d.expires || d.expires >= today)
  .sort((a, b) => String(b.added || "").localeCompare(String(a.added || "")));

const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const slug = s => String(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const name = s => String(s).trim().replace(/(^|\s)([a-z])/g, (m, a, b) => a + b.toUpperCase());
const day = s => new Date(s + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const json = o => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, "\\u003c") + "</script>";
const fill = (html, mark, text) => {
  if (!html.includes(mark)) throw new Error("index.html is missing " + mark);
  return html.replace(mark, () => text);
};

const stores = new Map();
deals.forEach(d => {
  const s = slug(d.store);
  if (!s) throw new Error("This store name cannot be used in a web address: " + d.store);
  if (!stores.has(s)) stores.set(s, { slug: s, name: name(d.store), live: [], all: [] });
  stores.get(s).all.push(d);
});
live.forEach(d => stores.get(slug(d.store)).live.push(d));

const plain = d => `<article class="ticket is-${esc(d.type)}"><div class="stub"><span class="figure long">${esc(d.save || "Sale")}</span></div>` +
  `<div class="body"><p class="store"><span class="store-name">${esc(d.store)}</span></p><h3 class="title">${esc(d.title)}</h3>` +
  (d.note ? `<p class="note">${esc(d.note)}</p>` : "") +
  `<div class="foot"><span class="ends">${d.expires ? "Ends " + day(d.expires) : "No end date"}</span></div></div></article>`;

const links = skip => [...stores.values()].filter(s => s.slug !== skip && s.live.length)
  .sort((a, b) => a.name.localeCompare(b.name))
  .map(s => `<a href="/stores/${s.slug}">${esc(s.name)} <span>${s.live.length}</span></a>`).join("\n        ");
const storeNav = (title, skip) => {
  const l = links(skip);
  return l && `<nav class="wrap stores" aria-label="${title}">
      <h2>${title}</h2>
      <div>
        ${l}
      </div>
    </nav>`;
};

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "stores"), { recursive: true });
COPY.forEach(f => fs.cpSync(path.join(__dirname, f), path.join(OUT, f), { recursive: true }));

let home = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
home = fill(home, "<!--LIST-->", live.map(plain).join("\n"));
home = fill(home, "<!--STORES-->", storeNav("Coupons by store"));
home = fill(home, "<!--DATA-->", json({
  "@context": "https://schema.org", "@type": "WebSite", name: "Coupon4u", alternateName: "coupon4u.store", url: SITE + "/"
}));
fs.writeFileSync(path.join(OUT, "index.html"), home);

stores.forEach(s => {
  const url = SITE + "/stores/" + s.slug;
  const n = s.live.length;
  const codes = s.live.filter(d => d.type === "coupon").length;
  const what = codes === n ? (n === 1 ? "coupon code" : "coupon codes") : (n === 1 ? "offer" : "offers");
  const updated = s.all.map(d => d.added || "").sort().pop();
  const title = `${s.name} coupon codes and deals | Coupon4u`;
  const intro = n ? `${n} ${s.name} ${what} listed.${updated ? " Last added " + day(updated) + "." : ""}`
    : `No live ${s.name} offers right now.`;
  const desc = n ? `${n} ${s.name} ${what}: ${s.live.slice(0, 2).map(d => d.title).join("; ")}. Copy a code and use it at checkout.`
    : `${s.name} offers on Coupon4u. None are live right now.`;
  fs.writeFileSync(path.join(OUT, "stores", s.slug + ".html"), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${url}">${n ? "" : '\n  <meta name="robots" content="noindex">'}
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${SITE}/share.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#ffd21f">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/style.css">
  ${json({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Coupon4u", item: SITE + "/" },
    { "@type": "ListItem", position: 2, name: s.name, item: url }] })}
</head>
<body>
  <header class="wrap bar">
    <a class="logo" href="/" aria-label="Coupon4u home">Coupon<b>4</b>u</a>
    <a class="btn" href="/submit">Submit a coupon</a>
  </header>
  <main>
    <section class="wrap store-page">
      <p class="crumb"><a href="/">All deals</a></p>
      <h1>${esc(s.name)} coupon codes</h1>
      <p class="intro-text">${esc(intro)}</p>
      <div id="list" class="list" data-store="${s.slug}">${s.live.map(plain).join("\n")}</div>
      ${codes ? `<div class="how">
        <h2>How to use your ${esc(s.name)} code</h2>
        <ol>
          <li>Press Copy code on the ticket you want.</li>
          <li>Open ${esc(s.name)} from the ticket and add your items to the cart.</li>
          <li>Paste the code into the discount box at checkout and check that the total drops before you pay.</li>
        </ol>
        <p>If a code is refused, it may have ended or may not cover sale items. Try another one from this page.</p>
      </div>` : ""}
    </section>
    ${storeNav("More stores", s.slug)}
  </main>
  <p id="live" class="sr" aria-live="polite"></p>
  <footer>
    <div class="wrap">
      <p>Some links earn us a commission when you buy. You pay the same price. Stores can change or end an offer at any time, so check the total before you pay.</p>
      <a href="/submit">Submit a coupon</a>
    </div>
  </footer>
  <script src="/config.js"></script>
  <script src="/deals.js"></script>
  <script src="/ticket.js"></script>
  <script src="/store.js"></script>
</body>
</html>
`);
});

const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10); // Pakistan is ahead of UTC
const last = list => list.map(d => d.added || "").filter(a => /^\d{4}-\d\d-\d\d$/.test(a) && a <= tomorrow).sort().pop();
const entry = (loc, mod) => `  <url><loc>${loc}</loc>${mod ? "<lastmod>" + mod + "</lastmod>" : ""}</url>`;
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[entry(SITE + "/", last(deals)), ...[...stores.values()].filter(s => s.live.length)
    .map(s => entry(SITE + "/stores/" + s.slug, last(s.all))), entry(SITE + "/submit")].join("\n")}
</urlset>
`);
console.log("Built " + live.length + " live deals and " + stores.size + " store pages");
