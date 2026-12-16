# Complete SEO Implementation Checklist
## Next.js Training & Education Platform

**Project Type:** B2B Corporate Training + B2C Online Courses  
**Framework:** Next.js  
**Primary Objective:** Improve organic search visibility, Google rankings, organic traffic, and qualified conversions.


> **Status legend (audited against the repo on 2026-12-10, code only, not the live site):**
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
- [~] Verify important pages are discovered by Google. _manual (Search Console). In code: every sitemap page is linked from the site except `/labs`, `/stacbot` and the coming-soon course_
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
- [ ] Unique metadata.
- [ ] Correct company contact details.
- [ ] Functional contact form.
- [ ] Form validation.
- [ ] Accessible form labels.
- [ ] Clear success and error messages.
- [ ] Spam protection.
- [ ] Relevant business information.
- [ ] Internal links.
- [ ] Appropriate contact CTA.
- [ ] Noindex only if there is a deliberate business or search strategy reason.

## 4.4 B2B Corporate Training Pages
Example: /corporate-training

- [x] Unique SEO title.
- [x] Unique meta description.
- [~] Target enterprise training keywords.
- [~] Clear H1 targeting corporate training intent.
- [~] Explain corporate training services.
- [ ] Explain available technologies.
- [ ] Explain customization options.
- [ ] Include enterprise use cases.
- [ ] Include training delivery models.
- [ ] Include industry-specific solutions where applicable.
- [ ] Include genuine case studies.
- [ ] Include trainer expertise.
- [ ] Include client testimonials with permission.
- [ ] Include corporate inquiry CTA.
- [ ] Include inquiry form.
- [ ] Add relevant internal links.
- [ ] Add breadcrumb navigation.
- [ ] Add appropriate structured data.
- [ ] Optimize images.
- [ ] Add contextual FAQs.
- [ ] Ensure B2B content is not mixed with individual enrollment messaging.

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
- [ ] Prerequisites.
- [x] Target audience.
- [x] Course duration.
- [~] Delivery format.
- [ ] Trainer information.
- [ ] Certification details where applicable.
- [ ] Course pricing where applicable.
- [~] Course availability.
- [~] Enrollment CTA.
- [x] Related courses.
- [ ] Student reviews where genuine.
- [~] Course FAQ.
- [ ] Course images with descriptive alt text.
- [~] Breadcrumb navigation.
- [x] Appropriate Course structured data.
- [ ] Ensure deleted courses return 404 or 410.
- [ ] Ensure unpublished courses are not publicly indexed.
- [~] Ensure unavailable courses have an intentional availability strategy.
- [ ] Ensure private course content is not exposed through public metadata.

## 4.6 Course Category Pages
Example: /courses/artificial-intelligence

- [ ] Unique metadata.
- [ ] Descriptive H1.
- [ ] Category introduction.
- [ ] Relevant category keywords.
- [ ] List of relevant courses.
- [ ] Unique course descriptions.
- [ ] Internal links to individual courses.
- [ ] Pagination if necessary.
- [ ] Breadcrumbs.
- [ ] Category-specific FAQs where useful.
- [ ] Avoid thin category pages.
- [ ] Avoid duplicate category and course content.
- [ ] Ensure empty categories are handled correctly.

## 4.7 Technology Training Pages
Examples:
- /training/artificial-intelligence
- /training/generative-ai
- /training/agentic-ai
- /training/aws
- /training/devops
- /training/data-science

- [ ] Unique metadata per technology.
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
- [ ] Blog categories.
- [ ] Search functionality where appropriate.
- [ ] Pagination.
- [x] Blog card titles.
- [x] Descriptive excerpts.
- [ ] Featured images.
- [x] Correct article links.
- [x] Avoid duplicate blog URLs.
- [ ] Ensure pagination URLs are crawlable.
- [ ] Handle empty blog categories.

## 4.9 Individual Blog Pages (/blog/[slug])
- [x] Unique SEO title.
- [x] Unique meta description.
- [x] One primary H1.
- [ ] Author information.
- [x] Publication date.
- [~] Modified date when genuinely updated.
- [ ] Relevant introduction.
- [x] Logical H2/H3 structure.
- [ ] Table of contents for long articles where useful.
- [ ] Internal links.
- [ ] External references to reliable sources.
- [ ] Featured image.
- [ ] Descriptive alt text.
- [x] Article structured data.
- [x] Breadcrumb structured data.
- [ ] Relevant FAQs when useful.
- [ ] Related articles.
- [ ] Author credibility information.
- [x] Social sharing metadata.
- [x] Correct canonical URL.
- [ ] Avoid keyword stuffing.
- [ ] Avoid duplicate content.
- [ ] Ensure draft articles are not indexable.
- [x] Ensure deleted articles are handled correctly.

## 4.10 Other Pages
- [ ] Services page.
- [ ] Training solutions page.
- [ ] Industry-specific training pages.
- [ ] Certification pages.
- [ ] Learning paths.
- [~] Events and webinars.
- [ ] Case studies.
- [ ] Testimonials.
- [ ] Careers.
- [ ] Privacy policy.
- [ ] Terms and conditions.
- [ ] Refund policy.
- [ ] FAQ page.

Every page must have an intentional indexability, metadata, canonical, and internal linking strategy.

# 5. Dynamic Pages and Edge Cases

## 5.1 Dynamic Routes
- [x] Verify every dynamic slug resolves correctly.
- [ ] Validate missing slugs.
- [x] Handle invalid slugs.
- [ ] Handle special characters in slugs.
- [ ] Handle uppercase slugs.
- [ ] Handle duplicate slugs.
- [ ] Handle deleted database records.
- [ ] Handle unpublished content.
- [ ] Handle API failures.
- [ ] Handle missing images.
- [~] Handle missing descriptions.
- [ ] Handle missing course pricing.
- [ ] Handle missing author information.
- [ ] Handle content with extremely long titles.
- [ ] Handle empty content.
- [x] Ensure invalid pages return proper 404 responses.
- [x] Ensure metadata does not become undefined or duplicated.

## 5.2 Pagination
- [ ] Implement crawlable pagination links.
- [ ] Use stable page URLs.
- [ ] Handle page=1 consistently.
- [ ] Handle invalid page numbers.
- [ ] Handle empty result pages.
- [ ] Handle pagination beyond the final page.
- [ ] Avoid infinite pagination.
- [ ] Use appropriate canonical strategy for each paginated page.
- [ ] Ensure paginated pages have discoverable links.
- [ ] Avoid indexing meaningless parameter combinations.

## 5.3 Search and Filtering
- [ ] Internal search results are handled intentionally.
- [x] Filter combinations do not create uncontrolled crawl spaces.
- [x] Sorting parameters do not create duplicate indexable pages.
- [x] Search query parameters do not generate unnecessary sitemap URLs.
- [ ] Empty search results are handled properly.
- [ ] Invalid filters are handled correctly.
- [ ] Filtered URLs have an intentional canonical/noindex strategy.
- [x] Important category pages remain crawlable.

## 5.4 Authentication and Private Pages
- [ ] Login pages have intentional indexability.
- [ ] Registration pages have intentional indexability.
- [ ] Dashboard pages are private.
- [ ] Student course dashboards are private.
- [ ] Admin pages are private.
- [ ] API routes do not expose private data.
- [ ] Private pages are protected through authentication and authorization.
- [ ] Sensitive information is never placed in public metadata.
- [ ] Private pages are excluded from XML sitemap.
- [ ] Robots.txt is not treated as an access-control mechanism.

# 6. Structured Data and Schema Markup

Implement valid JSON-LD structured data.

- [x] Organization schema.
- [ ] WebSite schema.
- [ ] WebPage schema where appropriate.
- [x] BreadcrumbList schema.
- [x] Course schema for eligible course pages.
- [x] Article schema for blog posts.
- [~] Person schema for genuine author profiles. _CEO `Person` on `/about-us` (name, title, LinkedIn, worksFor); blog author profiles do not exist yet_
- [ ] Event schema for eligible public events.
- [ ] VideoObject schema for qualifying videos.
- [ ] LocalBusiness schema only if applicable.
- [ ] EducationalOrganization schema only if the organization qualifies.
- [ ] Review schema only when eligible and compliant.
- [ ] FAQ content structured data only where appropriate.

Validation:
- [~] No malformed JSON-LD.
- [ ] No missing required properties.
- [x] No fabricated ratings.
- [x] No misleading pricing.
- [x] No duplicate conflicting schemas.
- [x] Structured data matches visible page content.
- [ ] Validate using Google Rich Results Test.
- [ ] Validate using Schema.org Validator.

# 7. Image and Media SEO

- [ ] Use descriptive image filenames.
- [~] Add descriptive alt text.
- [x] Use empty alt text for purely decorative images.
- [~] Use next/image where appropriate.
- [ ] Serve appropriately sized images.
- [ ] Prefer modern formats such as WebP and AVIF where supported.
- [ ] Configure responsive image sizes.
- [ ] Avoid unnecessarily large images.
- [ ] Avoid lazy loading the LCP image.
- [x] Use priority loading or fetchPriority appropriately for the LCP image.
- [ ] Lazy-load below-the-fold images.
- [ ] Set image width and height.
- [ ] Prevent layout shifts.
- [ ] Optimize hero banners.
- [ ] Optimize course thumbnails.
- [ ] Optimize blog featured images.
- [ ] Optimize logos.
- [x] Add Open Graph images.
- [ ] Ensure important images are crawlable.
- [ ] Avoid broken image URLs.
- [ ] Add video transcripts or descriptions where useful.
- [ ] Add VideoObject schema when eligible.

# 8. Core Web Vitals and Performance

Measure real performance using PageSpeed Insights and Chrome UX Report where data is available.

Target Google's current good thresholds:

- [ ] LCP: 2.5 seconds or less.
- [ ] INP: 200 milliseconds or less.
- [ ] CLS: 0.1 or less.

Additional checks:
- [ ] Optimize server response time.
- [~] Reduce unnecessary JavaScript.
- [ ] Reduce unused CSS.
- [x] Optimize font loading.
- [ ] Avoid excessive third-party scripts.
- [ ] Optimize image delivery.
- [ ] Use caching appropriately.
- [ ] Use CDN delivery where appropriate.
- [~] Avoid excessive client components.
- [ ] Avoid layout shifts.
- [ ] Optimize navigation responsiveness.
- [ ] Optimize mobile performance.
- [ ] Check slow API dependencies.
- [ ] Check performance on low-end mobile devices.
- [ ] Test important pages individually.
- [ ] Verify production performance rather than relying only on localhost.

# 9. Internal Linking and Website Architecture

- [x] Homepage links to major business sections.
- [ ] B2B pages link to related enterprise solutions.
- [~] Course pages link to relevant categories.
- [ ] Category pages link to individual courses.
- [ ] Blogs link to relevant courses.
- [ ] Blogs link to relevant training services.
- [ ] Related articles are displayed where useful.
- [~] Breadcrumbs are implemented.
- [x] Navigation links are crawlable.
- [x] Footer links are relevant.
- [~] Avoid orphan pages.
- [ ] Avoid excessive internal links.
- [ ] Avoid broken internal links.
- [x] Use descriptive anchor text.
- [ ] Avoid repetitive exact-match anchors.
- [x] Important pages should be reachable through logical navigation.
- [ ] Maintain a sensible site hierarchy.

# 10. Content Quality and On-Page SEO

- [ ] Every indexable page has a clear search intent.
- [ ] Every page targets a defined primary topic.
- [ ] Avoid keyword cannibalization.
- [ ] Avoid duplicate content.
- [ ] Avoid automatically generated thin pages.
- [ ] Write original and useful content.
- [ ] Include practical information.
- [ ] Include relevant expertise.
- [ ] Maintain accurate information.
- [x] Use descriptive headings.
- [ ] Avoid excessive keyword repetition.
- [ ] Include related semantic terms naturally.
- [ ] Keep content updated when necessary.
- [ ] Show genuine author or company expertise.
- [ ] Add supporting references where appropriate.
- [ ] Avoid misleading claims.
- [ ] Ensure content matches the search intent.
- [ ] Ensure CTA matches the page's audience.

# 11. B2B SEO and Lead Generation

- [~] Dedicated corporate training landing page.
- [ ] Dedicated enterprise AI training pages.
- [ ] Dedicated technology training pages.
- [ ] Industry-specific landing pages where justified.
- [ ] Customized training information.
- [ ] Enterprise training delivery information.
- [ ] Genuine customer case studies.
- [ ] Corporate testimonials.
- [ ] Trainer credentials.
- [~] Corporate inquiry forms.
- [ ] Relevant conversion tracking.
- [ ] Clear business contact information.
- [ ] Internal links between related enterprise services.
- [ ] Unique keywords for each enterprise service.
- [ ] Avoid duplicate pages targeting identical corporate search intent.

# 12. B2C SEO and Course Enrollment

- [x] Dedicated course landing pages.
- [ ] Course category landing pages.
- [ ] Course-specific keyword research.
- [x] Detailed curriculum.
- [x] Learning outcomes.
- [x] Course duration.
- [ ] Prerequisites.
- [ ] Course format.
- [ ] Instructor details.
- [ ] Certification information where applicable.
- [ ] Pricing information where appropriate.
- [~] Enrollment CTA.
- [x] Related course recommendations.
- [ ] Genuine learner reviews.
- [x] Course structured data.
- [ ] Enrollment conversion tracking.
- [ ] Handle discontinued courses.
- [ ] Handle sold-out or unavailable courses.
- [ ] Avoid indexing empty course pages.

# 13. International and Multilingual SEO

If the website serves multiple countries or languages:

- [ ] Configure language-specific URLs.
- [ ] Implement hreflang correctly.
- [ ] Add self-referencing hreflang.
- [ ] Configure x-default where appropriate.
- [ ] Ensure reciprocal hreflang references.
- [ ] Use correct language and regional codes.
- [ ] Avoid incorrect language targeting.
- [ ] Use region-specific canonical strategies.
- [ ] Ensure translated content is genuinely translated.
- [ ] Include localized metadata.
- [ ] Avoid automatic redirection that prevents crawling.

# 14. Security and SEO

- [ ] Enforce HTTPS.
- [ ] Avoid mixed content.
- [ ] Protect private API endpoints.
- [ ] Prevent unauthorized access to admin routes.
- [ ] Avoid leaking staging URLs.
- [x] Prevent sensitive information in public metadata.
- [ ] Configure security headers appropriately.
- [ ] Prevent spam-generated indexable pages.
- [ ] Protect public forms against spam.
- [ ] Avoid exposing database identifiers or private information in SEO content.

# 15. Google Search Console and Analytics

## Google Search Console
- [ ] Verify domain ownership.
- [ ] Submit XML sitemap.
- [ ] Monitor indexing status.
- [ ] Monitor crawl errors.
- [ ] Monitor page indexing.
- [ ] Check URL Inspection results.
- [ ] Monitor Core Web Vitals.
- [ ] Monitor mobile usability signals where available.
- [ ] Check manual actions.
- [ ] Check security issues.
- [ ] Monitor impressions.
- [ ] Monitor clicks.
- [ ] Monitor CTR.
- [ ] Monitor average position.
- [ ] Monitor keyword queries.
- [ ] Monitor indexed and excluded URLs.

## Google Analytics 4
- [ ] Install GA4.
- [ ] Configure consent requirements where applicable.
- [ ] Track organic traffic.
- [ ] Track course page visits.
- [ ] Track course enrollments.
- [ ] Track corporate inquiry submissions.
- [ ] Track CTA clicks.
- [ ] Track form completion.
- [ ] Track conversion events.
- [ ] Avoid duplicate event tracking.
- [ ] Exclude internal traffic where appropriate.
- [ ] Verify conversion events.

# 16. Accessibility and SEO

- [~] Semantic HTML structure.
- [x] Correct heading hierarchy.
- [ ] Descriptive link text.
- [ ] Image alt text.
- [~] Accessible forms.
- [ ] Keyboard navigation.
- [ ] Sufficient color contrast.
- [ ] Accessible mobile navigation.
- [ ] Meaningful button labels.
- [x] Correct language attribute.
- [ ] No inaccessible content hidden behind interactions.
- [ ] Ensure important information is available to assistive technologies.

# 17. SEO Testing and Validation

## Automated Testing
- [ ] Validate title tags.
- [ ] Validate meta descriptions.
- [ ] Validate canonical URLs.
- [ ] Validate robots directives.
- [ ] Validate sitemap URLs.
- [ ] Validate internal links.
- [ ] Validate broken links.
- [ ] Validate image alt attributes.
- [ ] Validate heading structure.
- [ ] Validate structured data.
- [ ] Validate HTTP status codes.
- [ ] Validate redirects.
- [ ] Validate dynamic routes.
- [ ] Validate duplicate metadata.
- [ ] Validate indexability.

## Manual Testing
- [ ] Test homepage.
- [ ] Test all B2B landing pages.
- [ ] Test all B2C course pages.
- [ ] Test all category pages.
- [ ] Test all blog pages.
- [ ] Test all static pages.
- [ ] Test dynamic routes.
- [ ] Test deleted pages.
- [ ] Test unpublished pages.
- [ ] Test invalid URLs.
- [ ] Test pagination.
- [ ] Test search and filters.
- [ ] Test mobile rendering.
- [ ] Test desktop rendering.
- [ ] Test production HTML.
- [ ] Test Google URL Inspection.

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

- [ ] Production domain is configured correctly.
- [ ] HTTPS is working.
- [ ] No staging domain references remain.
- [ ] Sitemap is generated correctly.
- [ ] Robots.txt is correct.
- [ ] Production pages are indexable.
- [ ] No accidental noindex directives.
- [ ] Canonical URLs use production domain.
- [ ] Metadata is correct.
- [ ] Structured data is valid.
- [ ] Redirects are working.
- [ ] 404 pages return correct status codes.
- [ ] Important internal links work.
- [ ] Images load correctly.
- [ ] Mobile responsiveness is verified.
- [ ] Core Web Vitals are checked.
- [ ] Google Search Console is configured.
- [ ] Analytics events are working.
- [ ] No critical SEO regressions.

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

- [ ] All indexable pages have unique metadata.
- [ ] All important pages have correct canonical URLs.
- [ ] All public pages have intentional indexing rules.
- [ ] All private pages are protected.
- [ ] Sitemap and robots.txt work correctly.
- [ ] All important dynamic routes are handled.
- [ ] Structured data is valid.
- [ ] No critical crawl or indexing issues remain.
- [ ] Images and media are optimized.
- [ ] Internal linking is complete.
- [ ] Performance targets have been evaluated.
- [ ] B2B and B2C pages have appropriate SEO strategies.
- [ ] Edge case tests pass.
- [ ] Production deployment has been validated.
- [ ] Search Console and Analytics are configured.

**Important:** Passing this checklist establishes technical and on-page SEO readiness. Actual rankings depend on competition, search intent, content quality, backlinks, brand authority, and ongoing performance.