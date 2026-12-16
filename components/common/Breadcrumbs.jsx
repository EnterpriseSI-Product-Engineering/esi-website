import Link from "next/link";
import JsonLd, { breadcrumbLd } from "@/components/common/JsonLd";
import { SITE_URL } from "@/lib/site";

// Visible trail + matching BreadcrumbList. items: [[name, path], ...] after Home.
export default function Breadcrumbs({ items, className = "mb-6" }) {
  const trail = [["Home", "/"], ...items];
  return (
    <nav aria-label="Breadcrumb" className={`text-sm text-neutral-600 ${className}`}>
      <JsonLd
        data={breadcrumbLd(
          trail.map(([name, path]) => [name, path === "/" ? SITE_URL : `${SITE_URL}${path}`]),
        )}
      />
      <ol className="flex flex-wrap gap-2">
        {trail.map(([name, path], i) =>
          i === trail.length - 1 ? (
            <li key={path} aria-current="page" className="text-neutral-900">{name}</li>
          ) : (
            <li key={path} className="flex gap-2">
              <Link href={path} className="hover:underline">{name}</Link>
              <span aria-hidden="true">/</span>
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}
