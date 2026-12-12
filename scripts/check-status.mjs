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
