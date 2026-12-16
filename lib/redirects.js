// Single source of truth for URL moves and removals.
//
// LEGACY_REDIRECTS: a page moved. Point `destination` straight at the FINAL
//   url (never at another redirect) so every move is a single hop. All are
//   served as permanent (308) redirects by next.config.ts.
// REMOVED_BLOG_SLUGS: a blog post was deleted for good with no replacement.
//   It answers 410 Gone (see proxy.js). Never redirect removed pages to "/".
//   For other removed paths, add the path to `config.matcher` in proxy.js too.
export const LEGACY_REDIRECTS = [
  // URL flattening (2.3): /thought-leadership/* sections moved up one level.
  // `:slug*` also matches the bare section index.
  {
    source: "/thought-leadership/product-innovation/:slug*",
    destination: "/product-innovation/:slug*",
  },
  { source: "/thought-leadership/blogs/:slug*", destination: "/blog/:slug*" },
  // AI Labs and StacBot pages removed: send visitors to the closest product page.
  { source: "/labs", destination: "/product/agentic-ai-builder-playground" },
  { source: "/stacbot", destination: "/product" },
];

export const REMOVED_BLOG_SLUGS = [];
