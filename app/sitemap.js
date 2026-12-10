import { SITE_URL } from "@/lib/site";
import { blogs } from "@/data/blogs";

// Routes are discovered from the filesystem at build time so new pages are
// never forgotten. /masterclass (404) and /team (noindex placeholder) are excluded.
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const APP_DIR = join(process.cwd(), "app");
const EXCLUDE = new Set(["/masterclass", "/team"]);

function walk(dir, base = "") {
  const routes = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory() || name.startsWith("[")) continue;
    const route = `${base}/${name}`;
    if (readdirSync(full).includes("page.jsx")) routes.push(route);
    routes.push(...walk(full, route));
  }
  return routes;
}

export default function sitemap() {
  const staticRoutes = ["", ...walk(APP_DIR)].filter((r) => !EXCLUDE.has(r));
  return [
    ...staticRoutes.map((r) => ({
      url: `${SITE_URL}${r}`,
      changeFrequency: r === "" ? "weekly" : "monthly",
      priority: r === "" ? 1 : r.startsWith("/courses") ? 0.9 : 0.7,
    })),
    ...blogs.map((b) => ({
      url: `${SITE_URL}/thought-leadership/blogs/${b.slug}`,
      lastModified: b.publishedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}
