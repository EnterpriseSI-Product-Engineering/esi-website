// Fails the build instead of publishing broken content: bad or duplicate slugs
// and missing fields would otherwise surface as 404s or empty metadata.
export function validateContent(kind, items, required) {
  const seen = new Set();
  for (const item of items) {
    const { slug } = item;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? ""))
      throw new Error(`${kind}: invalid slug "${slug}"`);
    if (seen.has(slug)) throw new Error(`${kind}: duplicate slug "${slug}"`);
    seen.add(slug);
    for (const key of required) {
      const value = item[key];
      if (!(Array.isArray(value) ? value.length : String(value ?? "").trim()))
        throw new Error(`${kind} "${slug}": missing ${key}`);
    }
  }
  return items;
}
