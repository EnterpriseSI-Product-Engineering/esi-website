// Builds complete per-page metadata so Open Graph and Twitter tags carry the
// page's own title/description (Next.js does not derive them from `title`,
// and a page-level `openGraph` replaces the layout's rather than merging).
// Page-level openGraph/twitter replace the layout's, so the file-convention
// image (app/opengraph-image.jsx) must be referenced explicitly.
export const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "EnterpriseSI - Accelerating Enterprise AI Journey",
};

export function buildMetadata({ title, description, path, robots }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "EnterpriseSI",
      locale: "en_US",
      title,
      description,
      url: path,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/twitter-image"],
    },
    ...(robots && { robots }),
  };
}
