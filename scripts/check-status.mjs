// Usage: npm run build && npm start (port 3000), then:
//   node scripts/check-status.mjs [baseUrl]
// Verifies sitemap URLs return 200 with no redirect, bad URLs return 404,
// and www/trailing-slash redirects are a single hop.
import http from "node:http";
const base = process.argv[2] ?? "http://localhost:3000";
const ua = { "user-agent": "Googlebot/2.1" };
const get = (p, extra = {}) =>
  fetch(base + p, { redirect: "manual", headers: { ...ua, ...extra } });

let failed = 0;
const check = (name, ok, got) => {
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : `  (got ${got})`}`);
};

const xml = await (await get("/sitemap.xml")).text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
check("sitemap lists URLs", urls.length > 0, urls.length);
for (const p of urls) {
  const r = await get(p);
  check(`200 ${p}`, r.status === 200, r.status);
  // Raw server HTML (no JavaScript): content must already be present, so a
  // crawler never receives only a loading state or an empty shell.
  const html = await r.text();
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  const words = html
    .replace(/<(script|style|svg|template)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter((w) => /\w/.test(w)).length;
  check(`  one h1 in raw HTML ${p}`, h1 === 1, h1);
  check(`  >=150 words in raw HTML ${p}`, words >= 150, words);
  check(`  no noindex ${p}`, !/name="robots"[^>]*noindex/.test(html), "noindex");
  check(`  no loading placeholder ${p}`, !/>\s*Loading\.{0,3}\s*</i.test(html), "Loading...");
}

// Dynamic-route and query-string edge cases
for (const [path, status] of [
  ["/blog/does-not-exist", 404],
  ["/courses/does-not-exist", 404],
  ["/blog/%C3%A9", 404],
  ["/blog/%A", 400],
  ["/Blog", 308],
  ["/blog/", 308],
  ["/blog?page=999", 200],
  ["/courses?filter=bogus", 200],
]) {
  const r = await get(path);
  check(`${status} ${path}`, r.status === status, r.status);
}
for (const p of ["/blog", "/courses"]) {
  const html = await (await get(`${p}?page=1&filter=x`)).text();
  check(
    `canonical ignores query on ${p}`,
    html.includes(`rel="canonical" href="https://enterprisesi.co${p}"`),
    "other canonical",
  );
}

// Next.js SEO files: robots, sitemap, manifest, icons, share images
for (const [path, type] of [
  ["/robots.txt", "text/plain"],
  ["/sitemap.xml", "xml"],
  ["/manifest.webmanifest", "json"],
  ["/favicon.ico", "icon"],
  ["/opengraph-image", "image/png"],
  ["/twitter-image", "image/png"],
]) {
  const r = await get(path);
  const ct = r.headers.get("content-type") ?? "";
  check(`${path} is 200 ${type}`, r.status === 200 && ct.includes(type.replace("icon", "")), `${r.status} ${ct}`);
}
const home = await (await get("/")).text();
check("home links /manifest.webmanifest", home.includes("/manifest.webmanifest"), "missing");
check("home twitter:image is /twitter-image", /twitter:image"[^>]*twitter-image/.test(home), "missing");
check("home og:image is /opengraph-image", /og:image"[^>]*opengraph-image/.test(home), "missing");

// error pages must never be indexable
for (const f of ["app/error.jsx", "app/global-error.jsx"]) {
  const src = (await import("node:fs")).readFileSync(f, "utf8");
  check(`noindex in ${f}`, src.includes('content="noindex"'), "missing");
}

for (const p of [
  "/this-page-does-not-exist",
  "/courses/not-a-course",
  "/blog/not-a-post",
]) {
  const r = await get(p);
  check(`404 ${p}`, r.status === 404, r.status);
}

const slash = await get("/courses/");
const loc = slash.headers.get("location") ?? "";
check(
  "trailing slash is a single 308 to the clean URL",
  slash.status === 308 && !loc.endsWith("/"),
  `${slash.status} ${loc}`,
);

// fetch() cannot override Host, so use node:http for the www check
const moves = [
  ["/thought-leadership/blogs", "/blog"],
  ["/thought-leadership/blogs/agentic-ai-playground-bfsi-fintech", "/blog/agentic-ai-playground-bfsi-fintech"],
  ["/thought-leadership/product-innovation", "/product-innovation"],
  ["/thought-leadership/product-innovation/aitech-webinar-series", "/product-innovation/aitech-webinar-series"],
  ["/Courses", "/courses"],
  ["/Courses/AI-Deployment-Strategist", "/courses/ai-deployment-strategist"],
];
for (const [from, to] of moves) {
  const r = await get(from);
  const l = r.headers.get("location") ?? "";
  const dest = l.startsWith("http") ? new URL(l).pathname : l;
  const final = await get(to);
  check(`308 ${from} -> ${to} (single hop)`, r.status === 308 && dest === to && final.status === 200, `${r.status} ${l} / target ${final.status}`);
}
for (const p of ["/courses/%20", "/courses/caf%C3%A9", "/%E0%A4%A", "/blog/%00"]) {
  const r = await get(p);
  check(`clean 404/400 for ${p}`, [400, 404].includes(r.status), r.status);
}

const www = await new Promise((resolve, reject) => {
  const u = new URL(base);
  http
    .request(
      { host: u.hostname, port: u.port, path: "/pricing", headers: { host: "www.enterprisesi.co" } },
      (res) => {
        res.resume();
        resolve({ status: res.statusCode, headers: { get: (k) => res.headers[k] ?? null } });
      },
    )
    .on("error", reject)
    .end();
});
check(
  "www -> apex is a single permanent hop",
  [301, 308].includes(www.status) &&
    www.headers.get("location") === "https://enterprisesi.co/pricing",
  `${www.status} ${www.headers.get("location")}`,
);

console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
