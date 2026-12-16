// On-page SEO regression test. Usage: npm run build && npm start, then:
//   npm run test:seo -- [baseUrl]
// Status codes and redirects are covered by check-status.mjs, run first.
const base = process.argv[2] ?? "http://localhost:3000";
const SITE = "https://enterprisesi.co";
const fails = [];
const warns = [];
const text = async (p) => (await fetch(base + p)).text();

const paths = [...(await text("/sitemap.xml")).matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
if (!paths.length) fails.push("sitemap is empty");

const titles = new Map();
const descriptions = new Map();
const links = new Set();
const add = (map, key, path) => map.set(key, [...(map.get(key) ?? []), path]);

for (const p of paths) {
  const html = await text(p);
  const one = (re, label) => {
    const found = [...html.matchAll(re)];
    if (found.length !== 1) fails.push(`${p}: ${found.length} ${label}`);
    return found[0]?.[1] ?? "";
  };
  const title = one(/<title>(.*?)<\/title>/g, "title tags").replace(/&amp;/g, "&");
  const desc = one(/<meta name="description" content="([^"]*)"/g, "descriptions");
  const canonical = one(/<link rel="canonical" href="([^"]*)"/g, "canonicals");
  one(/<h1[\s>]()/g, "h1");
  add(titles, title, p);
  add(descriptions, desc, p);
  if (title.length > 65) warns.push(`${p}: title ${title.length} chars`);
  if (desc.length < 50 || desc.length > 170) warns.push(`${p}: description ${desc.length} chars`);
  if (canonical.replace(/\/$/, "") !== (SITE + p).replace(/\/$/, ""))
    fails.push(`${p}: canonical is ${canonical}`);
  if (/name="robots" content="[^"]*noindex/.test(html)) fails.push(`${p}: noindex`);
  if (/localhost:\d+|staging\./.test(canonical)) fails.push(`${p}: staging canonical`);
  for (const [img] of html.matchAll(/<img [^>]*>/g))
    if (!/ alt=/.test(img)) fails.push(`${p}: img without alt`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      if (!JSON.parse(json)["@type"]) fails.push(`${p}: JSON-LD without @type`);
    } catch {
      fails.push(`${p}: malformed JSON-LD`);
    }
  }
  let level = 0;
  for (const [, n] of html.matchAll(/<h([1-6])[\s>]/g)) {
    if (level && Number(n) > level + 1) {
      warns.push(`${p}: heading jumps h${level} to h${n}`);
      break;
    }
    level = Number(n);
  }
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g))
    if (!href.startsWith("/_next")) links.add(href);
}

for (const [kind, map] of [["title", titles], ["description", descriptions]])
  for (const [, on] of map) if (on.length > 1) fails.push(`duplicate ${kind}: ${on.join(", ")}`);

for (const l of links) {
  const { status } = await fetch(base + l, { redirect: "manual" });
  if (status !== 200) fails.push(`link ${l} returns ${status}`);
}

const headers = (await fetch(base + "/")).headers;
for (const h of ["x-content-type-options", "x-frame-options", "referrer-policy"])
  if (!headers.get(h)) fails.push(`missing header ${h}`);

warns.forEach((w) => console.log("WARN ", w));
fails.forEach((f) => console.log("FAIL ", f));
console.log(`${paths.length} pages, ${links.size} links, ${fails.length} failures, ${warns.length} warnings`);
process.exit(fails.length ? 1 : 0);
