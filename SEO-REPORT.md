# SEO Report: Client → Server Rendering (EnterpriseSI, Next.js 16 App Router)

Scope: audit of this repo's code only. I did not inspect the live site, Search Console, or any ranking or keyword data, so none of those are claimed here. `next build` passes after the changes (41 routes).

## 1. Findings

The project uses the App Router with `cacheComponents: true`. Every page is a thin server `page.jsx` that renders a component from `views/`. 11 of the 33 view files started with `"use client"`, which pushed whole page trees into the client bundle.

| View | Why it was client | Verdict |
|---|---|---|
| Home, About, Pricing, Stacbot, AgenticAIBusinessPilotAccelerators, AITalentTransformationStrategy | Nothing. No hooks, events or browser APIs. | Unnecessary, **fixed** |
| BlogPost | `useParams()`, but `slug` is already passed as a prop. | Unnecessary, **fixed** |
| ProductInnovation | `framer-motion` animations only. | **Fixed** (animations moved to the existing `Reveal` client wrapper) |
| Courses | `useState` for the filter pills. | **Fixed** (client island holds the filter only) |
| AgenticAIBuilderPlayground, AIForwardDeployedArchitect, Demo | Carousels with timers, a modal download form, a demo form. | Genuinely interactive, **left as is** (see P2) |

Even before the changes, Next.js pre-renders client components, so the HTML was crawlable. The gains are a smaller JS bundle, better INP/LCP, and content that no longer depends on hydration.

## 2. Changes made

**Client → server**
- Removed `"use client"` from `views/Home.jsx`, `About.jsx`, `Pricing.jsx`, `Stacbot.jsx`, `AgenticAIBusinessPilotAccelerators.jsx` and `AITalentTransformationStrategy.jsx`.
- Removed it from `components/home/OurVision.jsx` and `components/labs/labpros.jsx`, which had no client features.
- `views/BlogPost.jsx`: dropped `useParams`; it now uses the `slug` prop only.
- `views/ProductInnovation.jsx`: replaced `Motion.div` with `<Reveal>` from `components/common/ScrollEffects.jsx`. The cards no longer slide in from the sides, only up.
- `views/Courses.jsx`: now a server component. It renders the h1, intro, all cards, the domain list and the "Why EnterpriseSI" section.
- New `components/courses/CourseCatalog.jsx` is a small client island that owns only the filter state. It receives the server-rendered nodes as props.

**SEO foundations**
- `lib/site.js` holds `SITE_URL` (`https://enterprisesi.co`, taken from the Footer links) and `SITE_NAME`.
- `app/layout.jsx` adds `metadataBase`, a self-referencing canonical per page (`alternates.canonical: "./"`), Open Graph and Twitter defaults, and Organization JSON-LD.
- Unique `description` added to the 31 pages that had none. The course descriptions come from `data/programs.json`.
- `app/robots.js` allows all crawlers and points to the sitemap.
- `app/sitemap.js` discovers routes from `app/` at build time and appends blog slugs. `/masterclass` is excluded because it returns 404.

**Folder rearrangement:** none. The structure (`app/` for routes, `views/` for page bodies, `components/<feature>/`) is consistent. Moving files would add churn without any SEO gain.

## 3. Verified in build output
- `/courses` HTML contains the `<h1>` and `<link rel="canonical" href="https://enterprisesi.co/courses">`.
- The sitemap lists 35 URLs, and `robots.txt` references it.

## 4. Remaining issues

| Pri | Issue | Impact | Fix |
|---|---|---|---|
| P0 | No `og:image` set; there is no 1200×630 image in `public/`. | Weak social and link previews | Add `app/opengraph-image.png` or set `openGraph.images`. |
| P0 | Footer links to internal pages use absolute `https://enterprisesi.co/...` URLs, and some point to different paths than this repo serves. | Possible broken links or redirect chains; skips client-side navigation | Use relative `next/link` paths and verify each route exists. |
| P1 | Blog posts have no `Article` JSON-LD. Course pages have no `Course` JSON-LD. | Rich-result eligibility | Add JSON-LD in `blogs/[slug]/page.jsx` and in each course page, generated from `data/`. |
| P1 | Blog detail route shows as "Partial Prerender" (`◐`) in the build output. Likely `await params` in `generateMetadata` under `cacheComponents`. | Slower first byte than fully static | Verify that the route is prerendered for known slugs. |
| P1 | `/team` is a placeholder (`<h1>team page</h1>`) and is in the sitemap. | Thin content | Build it out or remove it from the sitemap and mark it noindex. |
| P1 | `AuroraBackground` (Stacbot) renders a `<main>` nested inside the layout's `<main>`. | Invalid HTML | Change it to `<div>`. |
| P2 | `AgenticAIBuilderPlayground` (745 lines) and `AIForwardDeployedArchitect` (586 lines) are fully client components. | Heavy hydration | Extract the carousel, accordion and modal into small client components, as done for Courses. |
| P2 | `Navbar`, `Footer` and `CTA` are client components in the root layout. | Shipped on every page | Footer and CTA are probably splittable: keep only the interactive bits client-side. |
| P2 | `Reveal`/framer-motion sets `opacity:0` in the initial HTML for animated sections. | Content hidden until JS runs (Google renders JS, but it hurts perceived performance) | Prefer CSS animations or animate only decorative elements. |
| P2 | Labs and Stacbot hero images use plain `<img>`, including a third-party CDN URL. | LCP and CLS | Use `next/image` and self-host. |
| P3 | `public/vite.svg` is unused. | Cosmetic | Delete. |

## 5. Keyword and content direction (strategic, no volume data)
The current copy is brand-led ("EnterpriseSI", "Agentic AI") and does not match the terms buyers search for. Pairing the existing course pages with intent-specific phrases would help. Search volumes were not available to me, so validate each term in Search Console or a keyword tool first.
- **B2B (corporate training):** enterprise AI training, AI upskilling for employees, corporate agentic AI workshops. Send these to `/solutions/*` pages with "Request Corporate Training" and "Contact Sales" CTAs.
- **B2C (individual courses):** AI agents course, RAG course, Forward Deployed Engineer certification. Send these to `/courses/*` pages with "Enroll Now" and "View Curriculum" CTAs.
- Keep B2B and B2C intent on separate pages, which the current `/solutions` vs `/courses` split already supports.
- Blog: there is one post. A cluster around BFSI AI adoption, FDE roles and RAG would build topical authority.

No ranking improvement is guaranteed. These changes remove technical blockers and improve page weight, and rankings depend on content quality and authority over time.

---

# Phase 2: Navigation, headings, metadata and structured data

Verified from `next build` output (static HTML): one `<h1>` on Home, Courses, Pricing, Stacbot, Labs and About; the Home page now links to all course pages; course and blog pages carry JSON-LD; `og:image` is set; `/team` is not in the sitemap.

## Issues found and fixed

| # | Issue | Fix | Pri |
|---|---|---|---|
| 1 | Navbar dropdown links (Radix) only render when opened, so the initial HTML had almost no internal links except the Footer. | The Footer is now the crawlable site map. `data/navigation.js` is the single source of links, covering Company, Products, Solutions, Courses (all live courses) and Resources. Footer uses `next/link` with relative URLs. | P0 |
| 2 | Footer had a broken link (`/solutions/technical-ai-programs`) and omitted Courses, Pricing, Demo and Blogs. | Fixed path to `/solutions/ai-technical-programs` and added the missing pages. | P0 |
| 3 | Heading hierarchy: Home, Pricing and About had no h1 in the view; Home slider, Stacbot, Labs and About had several. | One h1 per page. `HeroSlider`: only the front chapter is h1, others h2. `PricingSection`: h1 on `/pricing`, h2 on Home. Section headings in Stacbot, Labs, About and the unused home sections moved to h2/h3. Visual styles are unchanged because Tailwind classes set the sizes. | P0 |
| 4 | Titles were generic "X \| EnterpriseSI". | `title.template` in `app/layout.jsx`; page titles are keyword-led (e.g. "AI Forward Deployed Engineer Course (80 Hours, 40 Labs)"). | P1 |
| 5 | No share image. | `app/opengraph-image.jsx` generates a default 1200×630 image for all routes. | P1 |
| 6 | No Course, Article or Breadcrumb structured data. | New `components/common/JsonLd.jsx`. `Course` and `BreadcrumbList` on course pages (Course skipped for "coming soon" programs); `BlogPosting` and `BreadcrumbList` on blog posts. | P1 |
| 7 | Blog date was text only. | Added `publishedAt` (ISO) in `data/blogs.js`, `<time dateTime>` in the post and list, and `openGraph.publishedTime` in `generateMetadata`. | P1 |
| 8 | Logo alt text was "logo". | Now "EnterpriseSI logo". Other images already had meaningful alt text. | P2 |
| 9 | `/team` is a placeholder. | `noindex, follow` and removed from the sitemap. Build the page out, then remove the noindex. | P2 |

## Deliberately not done
- **FAQPage schema:** the `questions` in `data/programs.json` have no answers, and Google requires visible Q&A content. Add answers first.
- **Flattening `/thought-leadership/product-innovation/*` URLs:** this needs a decision on the new URL structure and 301 redirects, since it changes indexed URLs. Recommended next.
- **Breadcrumb schema on the other pages:** only course and blog pages have it so far.
- **Navbar dropdown content:** left as is. The Footer carries the crawlable links, so the dropdown logic stays untouched to avoid UI regressions.
- **Plain `<img>` to `next/image`:** the product screenshots are still plain `<img>`; this affects performance (LCP), not crawlability.

## Remaining backlog
1. Decide the new URLs for the product-innovation pages, then add redirects in `next.config.ts`.
2. Add answers to the course questions, then FAQPage schema.
3. Build out `/team`, then drop the noindex.
4. Content: more blog posts targeting B2B and B2C terms (validate keywords with real data first).
5. Move product screenshots to `next/image` and shorten the long blog title.

## Phase 3: Navbar keywords
Labels now use terms people search for, while URLs, dropdown layout and styling are unchanged (desktop and mobile menus updated together):

| Before | After |
|---|---|
| Platform | AI Platform |
| AI Native Talent | Enterprise AI Training |
| Courses | AI Courses |
| Thought Leadership | Resources |
| "AI Enablement for your Employees" (dropdown heading) | Corporate AI Training & Employee Upskilling |
| Blogs | Agentic AI Blogs |
| View all courses | View all AI courses |

The desktop menu is now a `<nav aria-label="Main navigation">` landmark, and the Footer group and link names match. Labels were kept short so the bar does not overflow at the `lg` breakpoint. Check this visually at 1024–1280px. These are keyword choices from judgment; validate them against Search Console query data once available.


---

## Phase 4: HTTP status codes (checklist 2.2)

**Added**
- `app/not-found.jsx`: branded 404 with links to courses, pricing, blog, about. Real 404 status and `noindex` (verified).
- `app/error.jsx`, `app/global-error.jsx`: friendly 500 UI, errors logged with `digest` (hook for Sentry or host logs).
- `lib/redirects.js`: single source for `LEGACY_REDIRECTS` (one permanent hop each, read by `next.config.ts`) and `REMOVED_BLOG_SLUGS` (served as 410 by `proxy.js`). Both are empty until a URL moves or is removed.
- `scripts/check-status.mjs`: run against `next start`; checks every sitemap URL is 200, bad URLs are 404, trailing-slash and www redirects are a single hop. All checks pass.

**Policy:** never redirect removed pages to the homepage; redirect to the closest equivalent (301/308) or return 410.

**Not applicable in code:** 400/401/403 (no API or private area), 429 (no own endpoints; configure at host/WAF), 500 monitoring (connect an error tracker).


---

## Phase 5: URL structure (checklist 2.3)

**Flattened URLs** (slugs unchanged, one redirect level removed):
| Old | New |
|---|---|
| `/thought-leadership/blogs` and `/<slug>` | `/blog` and `/blog/<slug>` |
| `/thought-leadership/product-innovation` and `/<slug>` | `/product-innovation` and `/<slug>` |

- Folders moved under `app/`; all internal links, navbar, footer data, sitemap, program data, canonicals and the blog `proxy.js` check use the new URLs.
- Two wildcard permanent (308) redirects in `lib/redirects.js` cover the index pages and every child URL in one hop.
- `proxy.js` now also: 308-redirects any path containing capitals to lowercase (percent-escapes untouched), and returns 400 for malformed percent-encoding.
- `scripts/check-status.mjs` extended: old-to-new redirects, uppercase redirects and encoded-URL checks. All checks pass and all 34 sitemap URLs return 200.

**Left as is:** the long product-innovation slugs (up to ~55 characters) were not shortened, to avoid a second round of redirects. Shorten them later only with a redirect per slug.


---

## Phase 6: Rendering and server-side SEO (checklist 3.2, 3.3)

**Verified**
- Raw server HTML (no JavaScript) of all 34 sitemap URLs has exactly one `<h1>`, 150+ words of content, no `noindex` and no loading placeholder. This is now an automated check in `scripts/check-status.mjs` (188 checks, all pass).
- Client islands start from the server-rendered state, so hydration does not remove SEO content: catalog filter defaults to "all", accordion content is `hidden` rather than unmounted, prices render in INR, footer year is set in an effect.
- Browser APIs and `Math.random` run only in effects or animation frames, so no render-time mismatches were found by code review.

**Changed**
- `app/error.jsx` and `app/global-error.jsx` now emit `<meta name="robots" content="noindex">` so an error state can never be indexed.
- Deliberately no `loading.jsx`: the pages are prerendered, and a root loading file would place a fallback ahead of the content in the streamed HTML.

**Not applicable yet:** ISR/revalidation and metadata refresh. All content lives in `data/*` and changes only on deploy. Add `cacheLife` or revalidation when a CMS or API is connected.

**Not done:** hydration warnings were not checked in a browser console. Currency flips to USD after hydration for visitors outside India, so prices differ between raw HTML (INR) and the rendered page for them.


---

## Phase 7: Next.js SEO files (checklist 3.3)

All ten items are now in place:
- `app/manifest.js` replaces `public/manifest.json` (name, id, scope, lang, categories, icons, theme from `lib/site.js`). Next serves it as `/manifest.webmanifest` and links it automatically, so the manual `manifest` entry was removed from `app/layout.jsx`.
- `app/twitter-image.jsx` re-uses the Open Graph artwork under its own route; `lib/seo.js` points `twitter:image` at `/twitter-image`.
- `app/favicon.ico` added so crawlers requesting `/favicon.ico` at the root get an icon (previously 404); the duplicate `.ico` entry in layout metadata was removed.
- `scripts/check-status.mjs` now also checks `robots.txt`, `sitemap.xml`, the manifest, favicon and both share images (status and content type), plus the home page's manifest, `og:image` and `twitter:image` tags. All checks pass.


---

## Phase 8: Homepage (checklist 4.1)

**Changed**
- `app/page.jsx`: keyword-led title "Enterprise AI Training & Agentic AI Platform | EnterpriseSI" (absolute, so the brand is not repeated), a matching description, and Open Graph/Twitter tags built from them.
- `components/home/AudiencePaths.jsx` (new, server component): two separate entry points. "For companies" links to the four solutions pages with a "Request a demo" CTA; "For individuals" links to the three live courses with "Explore all courses". B2B and B2C stay apart.
- `components/home/LatestBlogs.jsx` (new, server component): the three newest posts as crawlable links, plus "All articles".
- `views/Home.jsx`: both sections added.
- Navbar and footer logo now use `next/image` (32 px) instead of a 237 KB 512 px PNG.
- Slider dots (hero and testimonials) keep their look but got a larger invisible tap area.

**Verified (production build, headless Chrome)**
- At 375, 768 and 1280 px: no horizontal scroll, one h1, no console errors or hydration warnings on /, /courses, /pricing, /about-us and /blog.
- `scripts/check-status.mjs` still passes every check.

**Left as is:** inline text links in the footer and the new cards are about 18-30 px tall, below the 44 px touch guideline; they are readable but not ideal for thumbs. Design-hook findings on gradient text and similar are pre-existing and untouched.


---

## Phase 9: About page (checklist 4.2)

**Changed** (`/about-us`)
- H1 is now "About EnterpriseSI" (was "Meet Our CEO", which described a person, not the page); "Meet our CEO" became an h2 above the founder card.
- New server components: `AboutMission` (mission and vision), `AboutExperience` (five CEO career facts), `AboutExplore` (internal links to platform, solutions, courses, pricing, blog, demo, plus a contact CTA with the sales email).
- CEO photo served through `next/image` with a descriptive alt; focus-areas heading renamed "Our focus areas" so there is one vision section.
- JSON-LD on the page: `Person` (CEO, linked to the Organization by `@id`) and `BreadcrumbList`.

**Verified** (production build): one h1; headings in order; 6 JSON-LD blocks parse; no horizontal scroll at 375/768/1280 px; no hydration errors; `scripts/check-status.mjs` passes. Chrome reports two harmless "resource preloaded but not used" notices for a font and a stylesheet.

**Needs your input**
- `data/teams.json` says "19 yrs in software products ... ex CTO/founder in 5 startups"; the page copy and meta description say "22+ years ... 3 AI startups". I used the page copy and kept the Person schema free of numbers. Please confirm the correct figures and make both sources match.
- Mission and vision wording was written from existing site copy; confirm it reflects how the company describes itself.
- No client names, awards or measurable results exist in the repo, so "genuine achievements" stays partial until real ones are supplied.
