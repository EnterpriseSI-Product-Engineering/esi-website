import { SITE_URL } from "@/lib/site";

// Server component: renders a JSON-LD structured data block.
// "<" is escaped so content can never close the script tag early.
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, url], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: url,
  })),
});

// AboutPage, CollectionPage etc., tied to the site-wide WebSite entity.
export const webPageLd = (type, path, name) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": `${SITE_URL}${path}#webpage`,
  url: `${SITE_URL}${path}`,
  name,
  isPartOf: { "@id": `${SITE_URL}/#website` },
});
