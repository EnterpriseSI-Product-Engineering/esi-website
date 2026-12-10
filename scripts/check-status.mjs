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
  "/thought-leadership/blogs/not-a-post",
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
