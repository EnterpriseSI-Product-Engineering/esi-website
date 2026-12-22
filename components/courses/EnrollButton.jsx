"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { api } from "@/lib/api";

const cls =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-[#1569a9] px-8 py-3.5 font-semibold text-white transition-colors hover:bg-[#0d5a8f]";

// Shows "Enter platform" to signed-in users who already own the course; everyone else gets "Enroll".
export default function EnrollButton({ slug }) {
  const [owned, setOwned] = useState(false);
  useEffect(() => {
    api("/payments/me").then((r) => setOwned(!!r.data?.courses?.includes(slug)));
  }, [slug]);

  return owned ? (
    <a href={process.env.NEXT_PUBLIC_LAB_URL} className={cls}>
      Enter platform
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  ) : (
    <Link href={`/checkout/${slug}`} className={cls}>
      Enroll
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
