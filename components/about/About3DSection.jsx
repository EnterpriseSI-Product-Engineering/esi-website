"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { BookOpen, Bot, LayoutDashboard, Network } from "lucide-react";

const DWELL_MS = 6500;

const SLIDES = [
  {
    id: "admin-panel",
    eyebrow: "01 · Admin Panel",
    category: "/ Learners & Analytics",
    duration: "Full Control",
    icon: LayoutDashboard,
    deckTitle: "Admin Panel & Analytics",
    deckDesc:
      "Manage learners, labs, study notes, assessments, and batch progress.",
    headlinePrefix: "Unified ",
    headlineShimmer: "Admin Panel & Analytics",
    summary:
      "See what is happening across every batch: track who finished which lab, update notes and coursework, and review assessment scores in one place.",
    rows: [
      {
        label: "01 · Learners",
        tag: "Live Tracking",
        tagTone: "primary",
        title: "Progress & Analytics",
        desc: "Check completion rates, cohort pace, and individual learner milestones.",
      },
      {
        label: "02 · Content",
        tag: "Labs & Notes",
        tagTone: "secondary",
        title: "Content, Labs & Notes",
        desc: "Organize, publish, and update hands-on labs, study notes, and modules.",
      },
      {
        label: "03 · Assessments",
        tag: "Evaluations",
        tagTone: "primary",
        title: "Assessment View",
        desc: "Review learner submissions, rubric scores, and skill readiness.",
      },
      {
        label: "04 · Insights",
        tag: "Reports",
        tagTone: "secondary",
        title: "Progress Analysis",
        desc: "Spot cohort-wide performance trends and where learners get stuck.",
      },
    ],
  },
  {
    id: "rag-labs",
    eyebrow: "02 · RAG Labs",
    category: "/ Retrieval & Study Notes",
    duration: "Hands-On",
    icon: BookOpen,
    deckTitle: "RAG Hands-On Labs & Notes",
    deckDesc:
      "Build search and retrieval pipelines alongside clear study notes.",
    headlinePrefix: "Mastering ",
    headlineShimmer: "RAG Labs & Study Notes",
    summary:
      "Pair hands-on retrieval labs with concise study notes covering document chunking, embeddings, hybrid search, reranking, and answer evaluation.",
    rows: [
      {
        label: "01 · Ingestion",
        tag: "Chunking",
        tagTone: "primary",
        title: "Document Pipelines",
        desc: "Parse, chunk, and index company PDFs, tables, and knowledge bases.",
      },
      {
        label: "02 · Retrieval",
        tag: "Hybrid RAG",
        tagTone: "secondary",
        title: "Vector & Keyword Search",
        desc: "Combine vector embeddings, BM25, and rerankers for better recall.",
      },
      {
        label: "03 · Study Notes",
        tag: "Reference",
        tagTone: "primary",
        title: "Structured Study Notes",
        desc: "Short architecture guides, pattern breakdowns, and quick-reference sheets.",
      },
      {
        label: "04 · Evaluation",
        tag: "Metrics",
        tagTone: "secondary",
        title: "Groundedness & Recall",
        desc: "Check citation accuracy, context precision, and faithfulness on real data.",
      },
    ],
  },
  {
    id: "ontologies-playground",
    eyebrow: "03 · Ontologies",
    category: "/ Knowledge Graphs",
    duration: "Playground",
    icon: Network,
    deckTitle: "Ontologies & Playground",
    deckDesc:
      "Model business entities and test graph queries in a live playground.",
    headlinePrefix: "Building with ",
    headlineShimmer: "Ontologies & Playground",
    summary:
      "Map out business entities, relationships, and rules through ontology labs and an interactive playground for testing GraphRAG.",
    rows: [
      {
        label: "01 · Modeling",
        tag: "Schemas",
        tagTone: "primary",
        title: "Domain Ontologies",
        desc: "Define entities, relationships, constraints, and business taxonomies.",
      },
      {
        label: "02 · Playground",
        tag: "Interactive",
        tagTone: "secondary",
        title: "Ontology Playground",
        desc: "Explore, query, and test knowledge graphs in a live sandbox.",
      },
      {
        label: "03 · GraphRAG",
        tag: "Context",
        tagTone: "primary",
        title: "Graph-Backed Answers",
        desc: "Pair structured graphs with LLMs for repeatable, traceable answers.",
      },
      {
        label: "04 · Labs",
        tag: "Hands-On",
        tagTone: "secondary",
        title: "Applied Graph Labs",
        desc: "Build semantic search and entity-matching workflows in cloud labs.",
      },
    ],
  },
  {
    id: "multiagent-labs",
    eyebrow: "04 · Multi-Agent",
    category: "/ Agent Systems",
    duration: "Production",
    icon: Bot,
    deckTitle: "Multi-Agent Hands-On Labs",
    deckDesc:
      "Wire up planners, tool calls, shared state, and approval checks.",
    headlinePrefix: "Orchestrating ",
    headlineShimmer: "Multi-Agent Hands-On Labs",
    summary:
      "Build and debug multi-agent workflows in live sandboxes—from splitting tasks and connecting MCP tools to tracing runs and adding human approvals.",
    rows: [
      {
        label: "01 · Workflows",
        tag: "DAGs",
        tagTone: "primary",
        title: "Agent Orchestration",
        desc: "Build supervisor, router, and multi-step execution flows.",
      },
      {
        label: "02 · Tooling",
        tag: "MCP",
        tagTone: "secondary",
        title: "Typed Tool Calling",
        desc: "Connect real APIs, sandboxed code execution, and retry handling.",
      },
      {
        label: "03 · Memory",
        tag: "State",
        tagTone: "primary",
        title: "Shared Agent Context",
        desc: "Keep short-term state and prior context across collaborating agents.",
      },
      {
        label: "04 · Governance",
        tag: "Traces",
        tagTone: "secondary",
        title: "Evals & Guardrails",
        desc: "Inspect run traces, add human sign-off gates, and test reliability.",
      },
    ],
  },
];

export default function About3DSection({ className = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const timerRef = useRef(null);
  const total = SLIDES.length;

  const startLoop = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
      setRunKey((k) => k + 1);
    }, DWELL_MS);
  }, [total]);

  useEffect(() => {
    startLoop();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startLoop]);

  const handleSelect = (idx) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    setRunKey((k) => k + 1);
    startLoop();
  };

  return (
    <section
      id="about"
      className={`w-full py-16 lg:py-24 bg-[#f9f7ef] text-neutral-900 border-b border-neutral-300/60 relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(640px 480px at 18% 50%, rgba(21, 105, 169, 0.08) 0%, rgba(21, 105, 169, 0) 70%),
          radial-gradient(520px 420px at 82% 25%, rgba(6, 182, 212, 0.06) 0%, rgba(6, 182, 212, 0) 70%),
          #f9f7ef`,
      }}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-neutral-900">
            Turn AI Ambition into{" "}
            <span className="text-[#1569a9]">Operating Advantage</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-neutral-600">
            Our{" "}
            <strong className="font-semibold text-neutral-900">
              Forward Deployed Engineers (AI FDEs)
            </strong>{" "}
            work directly with your teams—pairing practical labs, clear study
            notes, and cloud sandboxes to ship working AI systems.
          </p>
        </div>

        {/* Unified 3D Deck -> Large Right Spotlight Stage */}
        <div
          className="deck-spotlight-stage"
          aria-label="Interactive 3D deck and zoom spotlight"
        >
          {SLIDES.map((slide, idx) => {
            const slot = (idx - activeIndex + total) % total;
            const Icon = slide.icon;

            return (
              <article
                key={slide.id}
                onClick={() => handleSelect(idx)}
                data-frame-index={idx}
                data-slot={slot}
                className="slide-card border p-6"
              >
                {/* Compact Deck View (Slots 1, 2, 3) */}
                <div className="deck-only flex h-full flex-col justify-between gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1569a9]">
                      {slide.eyebrow}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1569a9]/10 text-[#1569a9]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-neutral-900">
                    {slide.deckTitle}
                  </h3>
                  <p className="text-xs leading-relaxed text-neutral-600">
                    {slide.deckDesc}
                  </p>
                </div>

                {/* Expanded Right-Hand Spotlight View (Slot 0) */}
                <div className="spotlight-only flex h-full flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="h-0 w-7 border-t border-[#1569a9]" />
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1569a9]">
                          {slide.eyebrow}
                        </span>
                        <span className="hidden sm:inline font-mono text-[11px] text-neutral-500">
                          {slide.category}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#1569a9]">
                        {slide.duration}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
                      {slide.headlinePrefix}
                      <span className="kinetic-shimmer">
                        {slide.headlineShimmer}
                      </span>
                    </h3>

                    <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-neutral-600">
                      {slide.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                    {slide.rows.map((row) => (
                      <div
                        key={row.label}
                        className="editorial-row flex flex-col gap-1 pt-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                            {row.label}
                          </span>
                          <span
                            className={`font-mono text-[11px] font-semibold ${
                              row.tagTone === "primary"
                                ? "text-[#1569a9]"
                                : "text-[#06b6d4]"
                            }`}
                          >
                            {row.tag}
                          </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-neutral-900">
                          {row.title}
                        </h4>
                        <p className="text-xs sm:text-sm leading-relaxed text-neutral-600">
                          {row.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="frame-progress-track">
                    {slot === 0 && (
                      <div
                        key={runKey}
                        className="frame-progress-fill is-running"
                      />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
