# Complete SEO Implementation Checklist
## Next.js Training & Education Platform

**Project Type:** B2B Corporate Training + B2C Online Courses  
**Framework:** Next.js  
**Primary Objective:** Improve organic search visibility, Google rankings, organic traffic, and qualified conversions.


> **Status legend (audited against the repo on 2026-12-10; sections 4.3-21 updated 2026-12-16, code only, not the live site):**
> `[x]` implemented in code and verified · `[~]` partly done or not fully verified · `[ ]` not done, or needs live/process work (Search Console, GA4, hosting, redirects, new pages).
> Items about Search Console, Analytics, hosting (HTTPS, www redirect, security headers) and ongoing monitoring cannot be verified from the repo and are left unticked.

---

# 1. Website-Wide SEO Foundation

## 1.1 Global Metadata
- [x] Configure a unique default title.
- [x] Configure a default meta description.
- [x] Configure metadataBase with the production website URL.
- [x] Implement dynamic page titles.
- [x] Implement unique meta descriptions for every indexable page.
- [x] Add appropriate title templates.
- [x] Configure canonical URLs.
- [x] Configure Open Graph metadata.
- [x] Configure Twitter/X card metadata.
- [x] Add default Open Graph image.
- [x] Verify metadata is rendered in server-generated HTML.
- [x] Ensure every page has exactly one meaningful H1.
- [x] Ensure no accidental duplicate title tags.
- [x] Ensure no accidental duplicate meta descriptions.
- [x] Remove development and staging URLs from production metadata.
- [x] Ensure internal links use canonical URL formats.
- [x] Configure a consistent trailing-slash policy.
- [x] Configure HTTPS as the canonical protocol.
- [x] Prevent www and non-www duplicate versions.
- [x] Remove unnecessary query parameters from canonical URLs.

## 1.2 Brand and Website Identity
- [x] Add Organization structured data. _`app/layout.jsx` (`@id`, legalName, logo, sameAs, contactPoint)_
- [x] Configure official company name. _`lib/site.js`: EnterpriseSI / legal name Intelligent Systems Private Limited_
- [x] Configure company logo.
- [x] Configure official website URL.
- [~] Add verified social media profiles. _LinkedIn only (the only profile on the site); add others to `SOCIAL_PROFILES` when they exist_
- [x] Add company contact information where appropriate. _sales@enterprisesi.co in Organization schema (already public on the site); no phone is published_
- [x] Configure consistent brand information across pages. _name, legal name, logo and URL come from `lib/site.js` (layout, schema, footer)_
- [x] Add favicon.
- [x] Add appropriate browser theme color. _`viewport.themeColor` and manifest `theme_color` set to #f9f7ef_
- [~] Verify brand information in Open Graph previews. _`og:site_name`, title and image verified in built HTML; check the rendered card in a social debugger after deploy_

# 2. Technical SEO

## 2.1 Crawling and Indexing
- [~] Verify Google can crawl the website. _Googlebot user-agent gets 200 + full HTML locally; confirm on the live domain with URL Inspection_
- [x] Verify important pages return HTTP 200. _all 34 sitemap URLs return 200 (local production build)_
- [x] Ensure important pages are indexable.
- [x] Configure robots.txt. _`app/robots.js`: allow all + sitemap_
- [x] Configure XML sitemap. _`app/sitemap.js`, auto-discovers routes; blog entries have `lastModified`_
- [x] Include only canonical, indexable URLs in the sitemap.
- [x] Exclude noindex pages from the sitemap. _`/team` excluded_
- [x] Exclude redirected URLs from the sitemap.
- [x] Exclude 404 and deleted pages. _`/masterclass` excluded_
- [x] Exclude staging and development URLs.
- [x] Verify sitemap is accessible. _`/sitemap.xml` and `/robots.txt` return 200 locally_
- [~] Submit sitemap to Google Search Console. _manual step: submit https://enterprisesi.co/sitemap.xml after deploy_
- [~] Verify important pages are discovered by Google. _manual (Search Console). In code: the `/labs` and `/stacbot` pages were removed and now redirect_
- [x] Check for accidental noindex directives. _only `/team` (intentional); no noindex on any sitemap URL_
- [x] Check for accidental robots.txt disallow rules. _no Disallow rules_
- [x] Check for conflicting robots meta tags and X-Robots-Tag headers. _no X-Robots-Tag headers; one robots meta at most_
- [x] Ensure important content is available without requiring user interaction. _fixed: Forward Deployed Architect accordion content is now in the HTML (`hidden`); curriculum uses `<details>`; carousels render all slides_
- [x] Ensure Googlebot can access CSS, JavaScript, and images required for rendering. _robots.txt blocks nothing, including `/_next/`_

## 2.2 HTTP Status Codes
- [x] 200: Valid pages return successful responses. _all 34 sitemap URLs verified by `scripts/check-status.mjs`_
- [x] 301: Permanent redirects are implemented correctly. _www → apex; future moves go in `lib/redirects.js` (`LEGACY_REDIRECTS`)_
- [x] 302: Temporary redirects are used only when appropriate. _none used_
- [x] 307/308: Redirect methods and permanence are intentional. _`permanent: true` = 308; trailing slash = single 308_
- [x] 400: Invalid requests are handled properly. _malformed percent-encoded URLs return 400 from `proxy.js`; no API routes or own forms to validate_
- [~] 401: Private content requires authentication. _N/A today: no private area_
- [~] 403: Restricted resources remain inaccessible. _N/A today: no restricted resources_
- [x] 404: Missing pages return genuine 404 status codes. _unknown routes, courses and blog slugs return 404; `proxy.js` fixes unknown blog slugs, which otherwise returned 200_
- [x] 410: Permanently removed content uses 410 where appropriate. _`REMOVED_BLOG_SLUGS` in `lib/redirects.js`, served by `proxy.js`; list is empty until something is removed_
- [~] 429: Rate limiting is configured appropriately. _N/A in code: no own endpoints; set at host/WAF (Vercel/Cloudflare)_
- [~] 500: Server errors are logged and resolved. _`app/error.jsx` + `app/global-error.jsx` log with digest; connect Sentry/host logs to finish_
- [x] No redirect loops.
- [x] No redirect chains.
- [x] No internal links pointing to 404 pages. _crawled 31 internal links from the sitemap pages: none broken_
- [x] No soft 404 pages. _blog soft-404 (200 + not-found UI) fixed with `proxy.js`_
- [x] No redirecting all deleted pages to the homepage. _policy documented in `lib/redirects.js`; none redirect to `/`_

## 2.3 URL Structure
- [x] Use readable URLs.
- [x] Use lowercase URL slugs.
- [x] Use hyphens instead of underscores.
- [x] Avoid unnecessary URL parameters.
- [x] Avoid duplicate URL paths.
- [x] Ensure dynamic routes generate predictable URLs.
- [x] Avoid unnecessary nested URL structures. _`/thought-leadership/blogs/*` → `/blog/*`, `/thought-leadership/product-innovation/*` → `/product-innovation/*`; max depth is now 2_
- [x] Configure canonical URLs for filtered pages.
- [x] Handle URL capitalization consistently. _`proxy.js` 308-redirects any path with capitals to lowercase (verified)_
- [x] Handle trailing slashes consistently.
- [x] Handle URL-encoded characters correctly. _valid escapes (`%C3%A9`) are preserved and 404; malformed ones (`%A`) return 400; verified_
- [x] Prevent duplicate content from multiple URL variations.
- [x] Preserve existing URL equity when changing slugs through redirects. _wildcard 308s in `lib/redirects.js`, one hop each, verified by `scripts/check-status.mjs`_

# 3. Next.js SEO Implementation

## 3.1 Next.js Metadata API
- [x] Configure root layout metadata.
- [x] Use generateMetadata() for dynamic pages.
- [x] Use static metadata for static pages.
- [x] Configure title templates.
- [x] Configure metadataBase.
- [x] Configure canonical URLs.
- [x] Configure robots metadata.
- [x] Configure Open Graph images.
- [x] Configure Twitter metadata.
- [x] Verify metadata inheritance and overrides.
- [x] Avoid generating metadata from unavailable or invalid API data.
- [x] Handle metadata for deleted database records.
- [x] Ensure metadata is unique for every dynamic route.
- [x] Ensure server-side metadata generation does not expose private information.

## 3.2 Rendering and Server-Side SEO
- [x] Use Server Components for SEO-critical content where appropriate.
- [x] Ensure important content is available in initial HTML.
- [x] Avoid depending entirely on client-side rendering for page content.
- [x] Verify dynamic content is rendered correctly. _`check-status.mjs` fetches raw HTML of all 34 pages: one h1 and 150+ words each, incl. blog posts, course pages, pricing and course catalog_
- [x] Verify JavaScript hydration does not remove SEO content. _client islands start from the server-rendered state (catalog filter "all", accordions `hidden` not unmounted, footer year, INR prices)_
- [x] Avoid hydration errors. _no console errors or warnings in headless Chrome on /, /courses, /pricing, /about-us and /blog at 375/768/1280 px (production build)_
- [x] Ensure important internal links are actual HTML links.
- [x] Handle loading.tsx correctly. _intentionally no `loading.jsx`: pages are prerendered, and a root one would put a fallback in front of the content_
- [x] Ensure Suspense fallbacks do not become the only content crawlers receive. _only `FluidCursor` is lazy (decorative); raw HTML has full content on every page_
- [x] Ensure error.tsx does not accidentally return successful empty pages. _`error.jsx` and `global-error.jsx` carry a message, `noindex`, and Next answers runtime failures with 500_
- [x] Use generateStaticParams() where static generation is appropriate.
- [~] Use ISR/revalidation where content updates frequently. _N/A today: all content lives in `data/*` and changes only on deploy; add `cacheLife`/revalidation when a CMS or API is connected_
- [~] Ensure cached SEO metadata is refreshed when content changes. _metadata is rebuilt on every deploy; revisit with a CMS_
- [x] Avoid indexing temporary loading states. _no loading states are served; error state is `noindex`_

## 3.3 Next.js SEO Files
- [x] app/robots.ts
- [x] app/sitemap.ts
- [x] app/manifest.ts where needed _`app/manifest.js` (replaces `public/manifest.json`), served as `/manifest.webmanifest` and auto-linked_
- [x] app/icon.tsx or favicon.ico _`app/favicon.ico` plus 16/32 px PNG and apple-touch icons in layout metadata_
- [x] app/opengraph-image.tsx or static Open Graph image
- [x] app/twitter-image.tsx or static Twitter image _`app/twitter-image.jsx` (1200x630, shared artwork); `buildMetadata` and every page point `twitter:image` at it_
- [x] Root layout metadata configuration
- [x] Appropriate not-found.tsx _`app/not-found.jsx`_
- [x] Appropriate error.tsx _`app/error.jsx` and `app/global-error.jsx`_
- [x] Appropriate loading.tsx _deliberately none, see 3.2_

For Pages Router projects, implement equivalent functionality using the appropriate Next.js APIs.

# 4. Page-Wise SEO Checklist

Every public-facing page must have a page-specific SEO review.

## 4.1 Homepage (/)
- [x] Unique SEO title. _"Enterprise AI Training & Agentic AI Platform | EnterpriseSI" (59 chars)_
- [x] Unique meta description.
- [x] One primary H1.
- [x] Clear company value proposition.
- [x] Introduction to corporate training services. _`AudiencePaths` "For companies" card_
- [x] Introduction to individual courses. _`AudiencePaths` "For individuals" card_
- [x] Links to important training categories. _links to all 4 `/solutions/*` pages and the 3 live courses_
- [x] Links to popular courses.
- [x] Links to important blogs. _`LatestBlogs` shows the 3 newest posts + link to `/blog`_
- [x] Clear B2B CTA.
- [x] Clear B2C CTA. _"Explore all courses" plus plan subscribe buttons; separate from the B2B "Request a demo"_
- [x] Organization schema.
- [x] Optimized hero image. _`next/image` with `sizes`, `priority` on the first slides; logo now resized by `next/image` (was a 237 KB PNG shown at 32 px)_
- [x] Descriptive image alt text. _hero and logo have descriptive alt; the footer logo is decorative (empty alt)_
- [x] Mobile responsiveness. _headless Chrome at 375/768/1280 px: no horizontal scroll, no console errors; slider dots got a larger tap area_
- [x] Canonical URL.
- [x] Open Graph metadata.

## 4.2 About Us (/about)
- [x] Unique metadata.
- [x] Company introduction.
- [x] Company mission and vision. _`AboutMission`; wording drawn from existing site copy, please confirm_
- [x] Company expertise and experience. _`AboutExperience` (5 facts from the CEO bio) plus the focus areas_
- [x] Team information where applicable.
- [~] Genuine company achievements. _only CEO career facts already on the page; no client names, awards or metrics exist in the repo to add_
- [x] Relevant internal links. _`AboutExplore` links to platform, solutions, courses, pricing, blog and demo_
- [x] Organization schema consistency.
- [x] Optimized images. _CEO photo now via `next/image` (WebP, responsive `sizes`, descriptive alt)_
- [x] Contact CTA. _"Talk to our experts" link + sales email in `AboutExplore`, plus the site-wide Book a demo banner_

## 4.3 Contact Us (/contact)
- [x] Unique metadata. _`app/contact/page.jsx`: unique title, 151-char description, canonical, OG/Twitter via `buildMetadata`_
- [x] Correct company contact details. _only published facts: sales@enterprisesi.co, LinkedIn, legal entity; no phone or address is published, so none is invented_
- [x] Functional contact form. _`components/contact/ContactForm.jsx`, posts via the same FormSubmit service as `/demo`; **activate by submitting once and confirming the FormSubmit email**_
- [x] Form validation. _name, email format and message length, checked in JS; focus moves to the first invalid field_
- [x] Accessible form labels. _every field has a `<label>`, `aria-invalid` and `aria-describedby` to the error text_
- [x] Clear success and error messages. _`role="status"` on success; `role="alert"` on failure with an email fallback (does not report success when the send fails, unlike `/demo`)_
- [x] Spam protection. _hidden honeypot field; no CAPTCHA, so add one if spam appears_
- [x] Relevant business information. _brand and legal entity, reply time, "find the right team" B2B/B2C split_
- [x] Internal links. _links to business AI programs, demo, courses, pricing and blog; footer now links to `/contact`_
- [x] Appropriate contact CTA. _"Send message" button; the global "Book a demo" banner is hidden on this page_
- [x] Noindex only if there is a deliberate business or search strategy reason. _indexable; in the sitemap; no noindex_

## 4.4 B2B Corporate Training Pages
Example: /corporate-training

- [x] Unique SEO title.
- [x] Unique meta description.
- [x] Target enterprise training keywords. _`/corporate-training` targets "corporate AI training"; no search-volume data used_
- [x] Clear H1 targeting corporate training intent.
- [x] Explain corporate training services.
- [x] Explain available technologies.
- [x] Explain customization options.
- [x] Include enterprise use cases.
- [~] Include training delivery models. _instructor-led, labs, assessment; online/on-site is not stated anywhere_
- [~] Include industry-specific solutions where applicable. _only BFSI/fintech (use case + blog)_
- [ ] Include genuine case studies. _none exist in the repo_
- [~] Include trainer expertise. _general instructor expertise; no named trainer profiles_
- [ ] Include client testimonials with permission. _none with verified permission_
- [x] Include corporate inquiry CTA.
- [x] Include inquiry form. _reuses the contact form; needs the same FormSubmit activation_
- [x] Add relevant internal links.
- [x] Add breadcrumb navigation.
- [x] Add appropriate structured data. _`Service` + `BreadcrumbList`_
- [x] Optimize images. _page uses no images_
- [x] Add contextual FAQs. _visible FAQ_
- [x] Ensure B2B content is not mixed with individual enrollment messaging.

## 4.5 Individual Course Pages
Example: /courses/[slug]

- [x] Unique SEO title per course.
- [x] Unique meta description.
- [x] Unique canonical URL.
- [x] Course name as H1.
- [x] Course description.
- [x] Learning objectives.
- [x] Detailed curriculum.
- [x] Course modules.
- [ ] Prerequisites. _not published for any course_
- [x] Target audience.
- [x] Course duration.
- [~] Delivery format. _"instructor-led live cohort"; online/on-site not stated_
- [ ] Trainer information.
- [ ] Certification details where applicable. _no certification stated_
- [~] Course pricing where applicable. _"Price on request"_
- [x] Course availability. _coming-soon course is labelled and offers updates instead of enrolment_
- [~] Enrollment CTA. _"Enroll" goes to `/demo`; there is no enrolment flow_
- [x] Related courses.
- [ ] Student reviews where genuine.
- [x] Course FAQ.
- [ ] Course images with descriptive alt text. _no course images exist_
- [x] Breadcrumb navigation.
- [x] Appropriate Course structured data.
- [x] Ensure deleted courses return 404 or 410. _static routes; unknown course URL returns 404_
- [~] Ensure unpublished courses are not publicly indexed. _the coming-soon course is indexed on purpose; there are no drafts_
- [x] Ensure unavailable courses have an intentional availability strategy.
- [x] Ensure private course content is not exposed through public metadata. _no private content in the repo_

## 4.6 Course Category Pages
Example: /courses/artificial-intelligence

- [x] Unique metadata. _`/courses/ai-engineering`, `/courses/ai-strategy`_
- [x] Descriptive H1.
- [x] Category introduction.
- [x] Relevant category keywords.
- [x] List of relevant courses.
- [x] Unique course descriptions.
- [x] Internal links to individual courses.
- [x] Pagination if necessary. _not needed: 2 courses per category_
- [x] Breadcrumbs.
- [x] Category-specific FAQs where useful.
- [x] Avoid thin category pages.
- [x] Avoid duplicate category and course content.
- [x] Ensure empty categories are handled correctly. _domain categories with no open courses have no page_

## 4.7 Technology Training Pages
Examples:
- /training/artificial-intelligence
- /training/generative-ai
- /training/agentic-ai
- /training/aws
- /training/devops
- /training/data-science

- [ ] Unique metadata per technology. _technology training pages removed on request_
- [ ] Unique H1.
- [ ] Technology-specific introduction.
- [ ] Related training programs.
- [ ] Relevant learning paths.
- [ ] Use cases.
- [ ] Prerequisites.
- [ ] Target audience.
- [ ] B2B and B2C sections where relevant.
- [ ] Links to relevant courses.
- [ ] Links to relevant corporate training pages.
- [ ] Technology-related blogs.
- [ ] Relevant FAQs.
- [ ] Breadcrumb schema.
- [ ] Avoid generating near-identical pages by replacing only the technology name.

## 4.8 Blog Listing Page (/blog)
- [x] Unique title and description.
- [x] Descriptive H1.
- [~] Blog categories. _category label only; one post_
- [x] Search functionality where appropriate. _not appropriate with one post_
- [~] Pagination. _not needed with one post_
- [x] Blog card titles.
- [x] Descriptive excerpts.
- [ ] Featured images. _no artwork in the repo_
- [x] Correct article links.
- [x] Avoid duplicate blog URLs.
- [~] Ensure pagination URLs are crawlable. _not needed with one post_
- [x] Handle empty blog categories. _empty-state message_

## 4.9 Individual Blog Pages (/blog/[slug])
- [x] Unique SEO title.
- [x] Unique meta description.
- [x] One primary H1.
- [~] Author information. _"EnterpriseSI team" byline; no named author_
- [x] Publication date.
- [~] Modified date when genuinely updated.
- [x] Relevant introduction. _excerpt shown as lead paragraph_
- [x] Logical H2/H3 structure.
- [x] Table of contents for long articles where useful. _generated from H2s on long posts_
- [x] Internal links.
- [ ] External references to reliable sources. _needs editorial sources_
- [ ] Featured image. _no artwork in the repo_
- [ ] Descriptive alt text. _no article images yet_
- [x] Article structured data.
- [x] Breadcrumb structured data.
- [ ] Relevant FAQs when useful. _optional_
- [~] Related articles. _lists other posts once there is more than one_
- [~] Author credibility information. _publisher box; no author bio_
- [x] Social sharing metadata.
- [x] Correct canonical URL.
- [ ] Avoid keyword stuffing. _needs editorial review_
- [x] Avoid duplicate content. _one post_
- [x] Ensure draft articles are not indexable. _`draft: true` in `data/blogs.js` removes a post (404, not in sitemap)_
- [x] Ensure deleted articles are handled correctly.

## 4.10 Other Pages
- [ ] Industry-specific training pages. _no industry content yet_
- [ ] Certification pages. _no certification is offered in the repo_
- [ ] Learning paths.
- [~] Events and webinars.
- [ ] Case studies. _needs real client work_
- [ ] Testimonials. _needs verified, permitted quotes_
- [ ] Careers. _needs hiring information_
- [ ] Privacy policy. _needs legal text_
- [ ] Terms and conditions. _needs legal text_
- [ ] Refund policy. _needs the business refund policy_
- [x] FAQ page. _`/faq`_

Every page must have an intentional indexability, metadata, canonical, and internal linking strategy.

# 5. Dynamic Pages and Edge Cases

## 5.1 Dynamic Routes
- [x] Verify every dynamic slug resolves correctly.
- [x] Validate missing slugs. _`/blog/` redirects to `/blog`; unknown slugs 404_
- [x] Handle invalid slugs.
- [x] Handle special characters in slugs. _encoded characters 404, malformed encoding 400; content slugs are validated_
- [x] Handle uppercase slugs. _`proxy.js` 308 to lowercase_
- [x] Handle duplicate slugs. _`lib/validateContent.js` fails the build on duplicate or malformed slugs_
- [x] Handle deleted database records. _N/A today: no database; removed posts go in `REMOVED_BLOG_SLUGS` (410)_
- [x] Handle unpublished content. _`draft: true` posts are excluded and 404_
- [x] Handle API failures. _the four forms that send data show an error instead of a false success; the Forward Deployed Architect syllabus form sends nothing_
- [~] Handle missing images. _local media all loads; team photos and product videos on `genailabs.blob.core.windows.net` did not resolve from the audit machine, and there is no fallback_
- [x] Handle missing descriptions. _build fails if a post or course has no excerpt/summary_
- [x] Handle missing course pricing. _shows "Price on request"_
- [x] Handle missing author information. _articles use the organisation as author_
- [x] Handle content with extremely long titles. _blog metadata titles are clipped; H1 wraps_
- [x] Handle empty content. _build fails on empty content_
- [x] Ensure invalid pages return proper 404 responses.
- [x] Ensure metadata does not become undefined or duplicated.

## 5.2 Pagination
- [~] Implement crawlable pagination links. _N/A today: no paginated pages (one blog post)_
- [~] Use stable page URLs. _N/A today: no paginated pages (one blog post)_
- [x] Handle page=1 consistently. _query strings canonicalise to the base URL_
- [x] Handle invalid page numbers. _`?page=999` returns the normal page with the base canonical_
- [~] Handle empty result pages. _N/A today: no paginated pages (one blog post)_
- [~] Handle pagination beyond the final page. _N/A today: no paginated pages (one blog post)_
- [x] Avoid infinite pagination. _no infinite scroll_
- [x] Use appropriate canonical strategy for each paginated page. _canonical strips `?page`_
- [~] Ensure paginated pages have discoverable links. _N/A today: no paginated pages (one blog post)_
- [x] Avoid indexing meaningless parameter combinations. _canonical strips parameters_

## 5.3 Search and Filtering
- [~] Internal search results are handled intentionally. _N/A today: no internal search_
- [x] Filter combinations do not create uncontrolled crawl spaces.
- [x] Sorting parameters do not create duplicate indexable pages.
- [x] Search query parameters do not generate unnecessary sitemap URLs.
- [x] Empty search results are handled properly. _course filter shows an empty-state message_
- [x] Invalid filters are handled correctly. _filtering is client state, not URL; unknown query parameters are ignored_
- [x] Filtered URLs have an intentional canonical/noindex strategy. _filters create no URLs_
- [x] Important category pages remain crawlable.

## 5.4 Authentication and Private Pages
- [~] Login pages have intentional indexability. _N/A today: no login page_
- [~] Registration pages have intentional indexability. _N/A today: no registration page_
- [~] Dashboard pages are private. _N/A today: no dashboard in this app_
- [~] Student course dashboards are private. _N/A today: no student dashboard in this app_
- [~] Admin pages are private. _N/A today: no admin pages_
- [x] API routes do not expose private data. _no API routes_
- [~] Private pages are protected through authentication and authorization. _N/A today: no private pages_
- [x] Sensitive information is never placed in public metadata. _only public facts in metadata_
- [x] Private pages are excluded from XML sitemap. _no private pages exist_
- [x] Robots.txt is not treated as an access-control mechanism. _robots.txt has no Disallow rules_

# 6. Structured Data and Schema Markup

Implement valid JSON-LD structured data.

- [x] Organization schema.
- [x] WebSite schema. _site-wide `WebSite` in `app/layout.jsx`_
- [x] WebPage schema where appropriate. _`AboutPage`, `ContactPage`, `CollectionPage` (courses, categories, blog)_
- [x] BreadcrumbList schema.
- [x] Course schema for eligible course pages.
- [x] Article schema for blog posts.
- [~] Person schema for genuine author profiles. _CEO `Person` on `/about-us` (name, title, LinkedIn, worksFor); blog author profiles do not exist yet_
- [~] Event schema for eligible public events. _N/A today: no dated public events_
- [~] VideoObject schema for qualifying videos. _N/A today: videos have no thumbnail or upload date, and their host did not resolve_
- [~] LocalBusiness schema only if applicable. _N/A today: no public business address_
- [~] EducationalOrganization schema only if the organization qualifies. _deliberately not used_
- [~] Review schema only when eligible and compliant. _N/A today: no genuine reviews_
- [x] FAQ content structured data only where appropriate. _deliberately no FAQPage markup_

Validation:
- [x] No malformed JSON-LD. _every block on all sitemap pages parses_
- [x] No missing required properties. _checked key fields per type; blog posts now include `image`_
- [x] No fabricated ratings.
- [x] No misleading pricing.
- [x] No duplicate conflicting schemas.
- [x] Structured data matches visible page content.
- [ ] Validate using Google Rich Results Test. _run after deploy_
- [ ] Validate using Schema.org Validator. _run after deploy_

# 7. Image and Media SEO

- [~] Use descriptive image filenames. _mostly descriptive; a few are not (`esi-02.png`, `Loss-copiliot.png`)_
- [x] Add descriptive alt text. _all 156 rendered images have an alt attribute_
- [x] Use empty alt text for purely decorative images.
- [~] Use next/image where appropriate. _product images converted; the remote team photo and StacBot GIF remain plain `<img>`_
- [x] Serve appropriately sized images. _`next/image` resizes local images_
- [x] Prefer modern formats such as WebP and AVIF where supported. _AVIF/WebP enabled in `next.config.ts`; the remote GIF is unchanged_
- [x] Configure responsive image sizes.
- [~] Avoid unnecessarily large images. _remote media could not be checked_
- [~] Avoid lazy loading the LCP image. _home hero has priority; other pages not measured_
- [x] Use priority loading or fetchPriority appropriately for the LCP image.
- [x] Lazy-load below-the-fold images. _`next/image` lazy-loads by default; videos use `preload="none"`_
- [~] Set image width and height. _all converted images; a few remote ones remain_
- [~] Prevent layout shifts. _not measured_
- [x] Optimize hero banners.
- [~] Optimize course thumbnails. _N/A today: no course thumbnails_
- [~] Optimize blog featured images. _N/A today: no blog featured images_
- [x] Optimize logos.
- [x] Add Open Graph images.
- [~] Ensure important images are crawlable. _local images crawlable; remote media host did not resolve_
- [~] Avoid broken image URLs. _39 links and 53 local media files all load; `genailabs.blob.core.windows.net` did not resolve_
- [ ] Add video transcripts or descriptions where useful. _needs transcripts written from the videos_
- [~] Add VideoObject schema when eligible. _N/A today, see section 6_

# 8. Core Web Vitals and Performance

Measure real performance using PageSpeed Insights and Chrome UX Report where data is available.

Target Google's current good thresholds:

- [ ] LCP: 2.5 seconds or less. _not measured: needs PageSpeed Insights or Lighthouse_
- [ ] INP: 200 milliseconds or less. _needs field data from real users_
- [ ] CLS: 0.1 or less. _not measured: needs PageSpeed Insights or Lighthouse_

Additional checks:
- [~] Optimize server response time. _pages are prerendered; production timing not measured_
- [~] Reduce unnecessary JavaScript.
- [x] Reduce unused CSS. _Tailwind generates only the classes in use_
- [x] Optimize font loading.
- [x] Avoid excessive third-party scripts. _no third-party scripts in the HTML_
- [x] Optimize image delivery. _`next/image` with AVIF/WebP_
- [x] Use caching appropriately. _prerendered pages send `s-maxage`_
- [ ] Use CDN delivery where appropriate. _hosting setting_
- [~] Avoid excessive client components.
- [ ] Avoid layout shifts. _not measured: needs PageSpeed Insights or Lighthouse_
- [ ] Optimize navigation responsiveness. _not measured: needs PageSpeed Insights or Lighthouse_
- [ ] Optimize mobile performance. _not measured: needs PageSpeed Insights or Lighthouse_
- [x] Check slow API dependencies. _pages call no API while rendering_
- [ ] Check performance on low-end mobile devices.
- [ ] Test important pages individually.
- [ ] Verify production performance rather than relying only on localhost.

# 9. Internal Linking and Website Architecture

- [x] Homepage links to major business sections.
- [x] B2B pages link to related enterprise solutions. _"Related enterprise solutions" block on solution and product pages_
- [x] Course pages link to relevant categories.
- [x] Category pages link to individual courses.
- [x] Blogs link to relevant courses.
- [x] Blogs link to relevant training services.
- [~] Related articles are displayed where useful. _shows other posts once there is more than one_
- [x] Breadcrumbs are implemented. _every page except the homepage_
- [x] Navigation links are crawlable.
- [x] Footer links are relevant.
- [x] Avoid orphan pages. _no orphaned sitemap pages_
- [x] Avoid excessive internal links. _at most 46 links on a page_
- [x] Avoid broken internal links. _no broken internal links_
- [x] Use descriptive anchor text. _replaced a "click here" link_
- [~] Avoid repetitive exact-match anchors. _not analysed beyond navigation and footer_
- [x] Important pages should be reachable through logical navigation.
- [x] Maintain a sensible site hierarchy. _URLs are at most two levels deep_

# 10. Content Quality and On-Page SEO

- [~] Every indexable page has a clear search intent. _unique titles; intent not mapped per page_
- [~] Every page targets a defined primary topic. _no approved keyword map per page_
- [~] Avoid keyword cannibalization. _no duplicate titles; keyword overlap not analysed_
- [~] Avoid duplicate content. _no duplicate titles or descriptions; body text not compared_
- [x] Avoid automatically generated thin pages. _no auto-generated pages; all have 150+ words_
- [ ] Write original and useful content. _needs editorial review_
- [ ] Include practical information. _needs editorial review_
- [~] Include relevant expertise. _expertise statements exist; no named trainers_
- [ ] Maintain accurate information. _needs the business owner to confirm_
- [x] Use descriptive headings. _heading order passes on all sitemap pages_
- [ ] Avoid excessive keyword repetition. _needs editorial review_
- [ ] Include related semantic terms naturally. _needs editorial review_
- [ ] Keep content updated when necessary. _needs editorial review_
- [~] Show genuine author or company expertise. _publisher box and CEO profile only_
- [ ] Add supporting references where appropriate. _needs editorial review_
- [ ] Avoid misleading claims. _needs the business owner to confirm (see training numbers and "Fortune 2000" claims)_
- [~] Ensure content matches the search intent. _not reviewed page by page_
- [~] Ensure CTA matches the page's audience. _B2B and course pages have their own CTAs; the global "Book a demo" banner also shows on some learner pages_

# 11. B2B SEO and Lead Generation

- [x] Dedicated corporate training landing page. _`/corporate-training`_
- [x] Dedicated enterprise AI training pages. _`/solutions/*` and `/corporate-training`_
- [ ] Dedicated technology training pages. _technology pages removed on request_
- [ ] Industry-specific landing pages where justified. _no industry content_
- [x] Customized training information.
- [~] Enterprise training delivery information. _online/on-site not stated_
- [ ] Genuine customer case studies. _needs real client work_
- [ ] Corporate testimonials. _needs permitted quotes_
- [~] Trainer credentials. _no named trainers_
- [x] Corporate inquiry forms. _activate FormSubmit with one test submission_
- [~] Relevant conversion tracking. _code ready; needs `NEXT_PUBLIC_GA_ID`_
- [~] Clear business contact information. _email only; no phone or address published_
- [x] Internal links between related enterprise services.
- [~] Unique keywords for each enterprise service. _no approved keyword map_
- [~] Avoid duplicate pages targeting identical corporate search intent. _unique titles; overlap not analysed_

# 12. B2C SEO and Course Enrollment

- [x] Dedicated course landing pages.
- [x] Course category landing pages.
- [~] Course-specific keyword research. _`KEYWORD-DISCOVERY.md` covers competitors, not per course_
- [x] Detailed curriculum.
- [x] Learning outcomes.
- [x] Course duration.
- [ ] Prerequisites. _not published_
- [~] Course format. _live cohort; online/on-site not stated_
- [ ] Instructor details. _not published_
- [ ] Certification information where applicable. _none stated_
- [~] Pricing information where appropriate. _"Price on request"_
- [~] Enrollment CTA. _goes to `/demo`; no enrolment flow_
- [x] Related course recommendations.
- [ ] Genuine learner reviews. _none published_
- [x] Course structured data.
- [~] Enrollment conversion tracking. _lead events only; there is no enrolment to track_
- [~] Handle discontinued courses. _remove the page and add a redirect in `lib/redirects.js`_
- [~] Handle sold-out or unavailable courses. _coming-soon state handled; no sold-out state_
- [x] Avoid indexing empty course pages. _build fails on missing content_

# 13. International and Multilingual SEO

If the website serves multiple countries or languages:

- [~] Configure language-specific URLs. _N/A today: single language (English)_
- [~] Implement hreflang correctly. _N/A today: single language (English)_
- [~] Add self-referencing hreflang. _N/A today: single language (English)_
- [~] Configure x-default where appropriate. _N/A today: single language (English)_
- [~] Ensure reciprocal hreflang references. _N/A today: single language (English)_
- [~] Use correct language and regional codes. _N/A today: single language (English)_
- [~] Avoid incorrect language targeting. _N/A today: single language (English)_
- [~] Use region-specific canonical strategies. _N/A today: single language (English)_
- [~] Ensure translated content is genuinely translated. _N/A today: single language (English)_
- [~] Include localized metadata. _N/A today: single language (English)_
- [~] Avoid automatic redirection that prevents crawling. _N/A today: single language (English)_

# 14. Security and SEO

- [x] Enforce HTTPS. _verified live: HTTP 308 to HTTPS, HSTS set_
- [x] Avoid mixed content. _no `http://` resources on any sitemap page_
- [~] Protect private API endpoints. _N/A today: no private API_
- [~] Prevent unauthorized access to admin routes. _N/A today: no admin routes_
- [~] Avoid leaking staging URLs. _the live copilot demo links to a `master.*.amplifyapp.com` address_
- [x] Prevent sensitive information in public metadata.
- [~] Configure security headers appropriately. _nosniff, frame, referrer and permissions headers added; no CSP yet_
- [x] Prevent spam-generated indexable pages. _no user-generated pages_
- [x] Protect public forms against spam. _honeypot on every form; no CAPTCHA_
- [x] Avoid exposing database identifiers or private information in SEO content. _no database_

# 15. Google Search Console and Analytics

## Google Search Console
- [ ] Verify domain ownership. _needs Search Console access_
- [ ] Submit XML sitemap. _needs Search Console access_
- [ ] Monitor indexing status. _needs Search Console access_
- [ ] Monitor crawl errors. _needs Search Console access_
- [ ] Monitor page indexing. _needs Search Console access_
- [ ] Check URL Inspection results. _needs Search Console access_
- [ ] Monitor Core Web Vitals. _needs Search Console access_
- [ ] Monitor mobile usability signals where available. _needs Search Console access_
- [ ] Check manual actions. _needs Search Console access_
- [ ] Check security issues. _needs Search Console access_
- [ ] Monitor impressions. _needs Search Console access_
- [ ] Monitor clicks. _needs Search Console access_
- [ ] Monitor CTR. _needs Search Console access_
- [ ] Monitor average position. _needs Search Console access_
- [ ] Monitor keyword queries. _needs Search Console access_
- [ ] Monitor indexed and excluded URLs. _needs Search Console access_

## Google Analytics 4
- [~] Install GA4. _code ready; needs `NEXT_PUBLIC_GA_ID`_
- [x] Configure consent requirements where applicable. _GA loads only after the visitor accepts_
- [~] Track organic traffic. _code ready; needs `NEXT_PUBLIC_GA_ID`_
- [~] Track course page visits. _code ready; needs `NEXT_PUBLIC_GA_ID`_
- [ ] Track course enrollments. _no enrolment flow exists_
- [~] Track corporate inquiry submissions. _code ready; needs `NEXT_PUBLIC_GA_ID`; `generate_lead`_
- [~] Track CTA clicks. _code ready; needs `NEXT_PUBLIC_GA_ID`; `cta_click`_
- [~] Track form completion. _code ready; needs `NEXT_PUBLIC_GA_ID`; `generate_lead`_
- [~] Track conversion events. _code ready; needs `NEXT_PUBLIC_GA_ID`_
- [~] Avoid duplicate event tracking. _one event per action; verify in DebugView_
- [ ] Exclude internal traffic where appropriate. _set in GA4 admin_
- [ ] Verify conversion events. _verify in GA4 after deploy_

# 16. Accessibility and SEO

- [x] Semantic HTML structure. _nav, main and footer landmarks; skip link_
- [x] Correct heading hierarchy.
- [x] Descriptive link text.
- [x] Image alt text.
- [x] Accessible forms. _all fields labelled, including the syllabus form_
- [~] Keyboard navigation. _skip link and Escape on the dialog added; no manual keyboard pass_
- [~] Sufficient color contrast. _muted text darkened to pass AA; light grey `neutral-400` text remains_
- [~] Accessible mobile navigation. _menu button state and close label added; not tested with a screen reader_
- [~] Meaningful button labels. _not audited button by button_
- [x] Correct language attribute.
- [x] No inaccessible content hidden behind interactions.
- [~] Ensure important information is available to assistive technologies. _not tested with a screen reader_

# 17. SEO Testing and Validation

## Automated Testing
- [x] Validate title tags. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate meta descriptions. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate canonical URLs. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate robots directives. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate sitemap URLs. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate internal links. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate broken links. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate image alt attributes. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate heading structure. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate structured data. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate HTTP status codes. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate redirects. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate dynamic routes. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate duplicate metadata. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Validate indexability. _covered by `npm run test:seo` and `scripts/check-status.mjs`_

## Manual Testing
- [~] Test homepage. _automated checks and earlier browser checks_
- [~] Test all B2B landing pages. _automated checks only_
- [~] Test all B2C course pages. _automated checks only_
- [~] Test all category pages. _automated checks only_
- [~] Test all blog pages. _automated checks only_
- [~] Test all static pages. _automated checks only_
- [x] Test dynamic routes. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [x] Test deleted pages. _unknown URLs return 404_
- [~] Test unpublished pages. _no drafts exist to test_
- [x] Test invalid URLs. _covered by `npm run test:seo` and `scripts/check-status.mjs`_
- [~] Test pagination. _N/A today: no pagination_
- [~] Test search and filters. _query strings tested; course filter not clicked through_
- [~] Test mobile rendering. _not fully re-tested on a phone_
- [~] Test desktop rendering. _spot-checked with screenshots_
- [~] Test production HTML. _local production build only; the live site is older_
- [ ] Test Google URL Inspection. _needs Search Console access_

# 18. SEO Edge Case Testing Matrix

| Scenario | Expected Result |
|---|---|
| Missing page slug | Genuine 404 |
| Deleted course | 404, 410, or intentional redirect |
| Unpublished course | Not publicly indexable |
| Missing SEO title | Safe fallback or validation failure |
| Missing description | Safe fallback or validation failure |
| Duplicate slug | Prevent publication |
| Invalid query parameters | Controlled response |
| Duplicate URL variants | Consistent canonical |
| HTTP URL | Redirect to HTTPS |
| www/non-www duplicate | One canonical host |
| Trailing slash variants | Consistent URL |
| Broken image | Fallback image |
| Missing image alt | Validation warning |
| Empty category | No thin indexable page |
| Invalid pagination | 404 or controlled response |
| API unavailable | Graceful failure, no misleading SEO metadata |
| Database record removed | Correct 404/410 handling |
| Redirect loop | Test failure |
| Redirect chain | Test warning |
| Accidental noindex | Test failure |
| Important page blocked | Test failure |
| Staging URL in production sitemap | Test failure |
| Duplicate canonical | Test failure |
| Malformed JSON-LD | Test failure |
| Private dashboard URL | Authentication required |
| Extremely long title | Metadata validation warning |
| Content with no H1 | Test failure |
| Multiple conflicting H1s | Review warning |
| Empty blog content | Prevent publication/indexing |
| Query-based duplicate pages | Canonical/noindex policy |

# 19. SEO Deployment Checklist

Before every production release:

- [~] Production domain is configured correctly. _apex works; `www` serves 200 instead of redirecting on the live site_
- [x] HTTPS is working. _verified live_
- [~] No staging domain references remain. _one `amplifyapp.com` demo link_
- [ ] Sitemap is generated correctly. _live `/sitemap.xml` returns 404_
- [ ] Robots.txt is correct. _live `/robots.txt` returns 404_
- [~] Production pages are indexable. _verified in the local build only_
- [~] No accidental noindex directives. _verified in the local build only_
- [~] Canonical URLs use production domain. _verified in the local build only_
- [~] Metadata is correct. _verified in the local build only_
- [~] Structured data is valid. _run Rich Results Test after deploy_
- [ ] Redirects are working. _live `www` does not redirect yet_
- [~] 404 pages return correct status codes. _verified in the local build only_
- [~] Important internal links work. _verified in the local build only_
- [~] Images load correctly. _remote media host did not resolve_
- [~] Mobile responsiveness is verified. _not fully re-tested on a phone_
- [ ] Core Web Vitals are checked. _not measured_
- [ ] Google Search Console is configured. _needs Search Console access_
- [ ] Analytics events are working. _needs GA ID_
- [~] No critical SEO regressions. _local tests pass; production not validated_

# 20. Ongoing SEO Monitoring

## Weekly
- [ ] Check Search Console indexing issues.
- [ ] Monitor organic clicks and impressions.
- [ ] Check broken links.
- [ ] Check newly published pages.
- [ ] Check important keyword movements.

## Monthly
- [ ] Analyze organic traffic.
- [ ] Analyze CTR.
- [ ] Review keyword performance.
- [ ] Review competitor content.
- [ ] Review backlink profile.
- [ ] Identify content gaps.
- [ ] Update outdated content.
- [ ] Review course landing page conversions.
- [ ] Review corporate inquiry conversions.
- [ ] Audit Core Web Vitals.

## Quarterly
- [ ] Perform complete technical SEO audit.
- [ ] Review website architecture.
- [ ] Review keyword strategy.
- [ ] Review content clusters.
- [ ] Review backlink quality.
- [ ] Review conversion performance.
- [ ] Identify new SEO opportunities.

---

# 21. Definition of Done

SEO implementation is considered complete only when:

- [x] All indexable pages have unique metadata.
- [x] All important pages have correct canonical URLs.
- [x] All public pages have intentional indexing rules.
- [~] All private pages are protected. _N/A today: no private pages_
- [~] Sitemap and robots.txt work correctly. _works in code; live site returns 404 for both_
- [x] All important dynamic routes are handled.
- [~] Structured data is valid. _passes local checks; external validators not run_
- [ ] No critical crawl or indexing issues remain. _live site needs this deploy_
- [~] Images and media are optimized. _remote media unverified_
- [x] Internal linking is complete.
- [ ] Performance targets have been evaluated. _speed not measured_
- [~] B2B and B2C pages have appropriate SEO strategies. _pages exist; no approved keyword strategy_
- [x] Edge case tests pass. _local build_
- [ ] Production deployment has been validated.
- [ ] Search Console and Analytics are configured.

**Important:** Passing this checklist establishes technical and on-page SEO readiness. Actual rankings depend on competition, search intent, content quality, backlinks, brand authority, and ongoing performance.