// Single source of truth for URL moves and removals.
//
// LEGACY_REDIRECTS: a page moved. Point `source` straight at the FINAL url
//   (never at another redirect) so every move is a single hop.
//   Example: { source: "/old-path", destination: "/new-path" }
// REMOVED_BLOG_SLUGS: a blog post was deleted for good with no replacement.
//   It answers 410 Gone (see proxy.js). Never redirect removed pages to "/".
//   For other removed paths, add the path to `config.matcher` in proxy.js too.
export const LEGACY_REDIRECTS = [];

export const REMOVED_BLOG_SLUGS = [];
