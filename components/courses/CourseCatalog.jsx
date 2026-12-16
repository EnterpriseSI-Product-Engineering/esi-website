"use client";

import { useState } from "react";

const COURSE_FILTERS = [
  { id: "all", label: "All" },
  { id: "technical", label: "Technical Program" },
  { id: "business", label: "Business Program" },
  { id: "domain", label: "Domain Training" },
];

const TRACK_BY_FILTER = { technical: "engineering", business: "strategy" };

/**
 * Client island: owns ONLY the filter state. All markup (heading, cards,
 * links) is rendered on the server by views/Courses.jsx and passed in as
 * props, so it stays in the initial HTML for crawlers.
 *
 * programCards: [{ id, track, node }]
 */
export default function CourseCatalog({ intro, programCards, domainSection }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleCards =
    activeFilter in TRACK_BY_FILTER
      ? programCards.filter((c) => c.track === TRACK_BY_FILTER[activeFilter])
      : programCards;

  const showPrograms = activeFilter !== "domain";
  const showDomain = activeFilter === "all" || activeFilter === "domain";

  return (
    <>
      <div className="max-w-3xl mx-auto text-center">
        {intro}
        <div
          role="group"
          aria-label="Filter courses by category"
          className="mt-8 grid grid-cols-2 sm:inline-flex w-full sm:w-auto items-center gap-1.5 sm:gap-1 p-1.5 rounded-xl bg-[#f2efe4] border border-neutral-300/80"
        >
          {COURSE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3 sm:px-4 py-2.5 sm:py-2 text-xs sm:text-sm font-medium rounded-lg text-center whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1569a9] ${
                  isActive
                    ? "bg-[#1569a9] text-white shadow-xs"
                    : "text-neutral-700 hover:text-neutral-900"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {showPrograms && (
        <section id="programs" className="scroll-mt-28 bg-[#f9f7ef]">
          <h2 className="sr-only">Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-neutral-300/80 bg-white max-w-5xl mx-auto">
            {visibleCards.map((c) => (
              <div key={c.id} className="contents">
                {c.node}
              </div>
            ))}
          </div>
          {visibleCards.length === 0 && (
            <p className="mt-6 text-center text-neutral-600">No courses in this category yet.</p>
          )}
        </section>
      )}

      {showDomain && domainSection}
    </>
  );
}
