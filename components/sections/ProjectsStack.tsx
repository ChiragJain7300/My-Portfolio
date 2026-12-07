"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects, Project } from "@/data";
import { ArchitectureModal } from "@/components/modals/ArchitectureModal";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Lock,
  Server,
} from "lucide-react";

type ProjectCategory = "all" | "fullstack" | "ai" | "backend";

const FLAGSHIP_SLUGS = [
  "wdm-platform",
  "blanca",
  "inventam-hrms",
  "verified-inbox",
] as const;

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function WdmSystemPreview() {
  return (
    <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-[#111517] text-[var(--color-text)] font-mono text-xs relative select-none">
      <div className="flex items-center justify-between border-b border-[var(--color-overlay0)]/25 pb-3">
        <div className="flex items-center gap-2 text-[var(--color-green)]">
          <Server className="w-4 h-4 shrink-0" />
          <span className="font-semibold text-[11px] tracking-wider uppercase">
            WDM_CATALOG_PIPELINE
          </span>
        </div>
        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#9ef01a]/12 border border-[#9ef01a]/35 text-[#9ef01a]">
          04:00 AM CRON
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-auto py-4">
        <div className="p-3 rounded-xl bg-[var(--color-surface0)]/80 border border-[var(--color-overlay0)]/25">
          <span className="text-[10px] text-[var(--color-overlay2)] block uppercase tracking-wider">
            OAUTH2 BUFFER
          </span>
          <span className="text-[var(--color-text)] font-semibold text-xs block mt-1">
            30s Pre-Refresh
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[var(--color-surface0)]/80 border border-[var(--color-overlay0)]/25">
          <span className="text-[10px] text-[var(--color-overlay2)] block uppercase tracking-wider">
            PARSER STREAM
          </span>
          <span className="text-[var(--color-text)] font-semibold text-xs block mt-1">
            Set Diff (A \ B)
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[var(--color-surface0)]/80 border border-[var(--color-overlay0)]/25">
          <span className="text-[10px] text-[var(--color-overlay2)] block uppercase tracking-wider">
            HEAP USAGE
          </span>
          <span className="text-[#9ef01a] font-semibold text-xs block mt-1">
            &lt;95 MB RAM
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[var(--color-surface0)]/80 border border-[var(--color-overlay0)]/25">
          <span className="text-[10px] text-[var(--color-overlay2)] block uppercase tracking-wider">
            INTEGRATION
          </span>
          <span className="text-[var(--color-text)] font-semibold text-xs block mt-1">
            4 Systems Unified
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[var(--color-overlay2)] border-t border-[var(--color-overlay0)]/25 pt-3">
        <span>Bol.com v10 ⇄ Monday.com</span>
        <span className="text-[var(--color-green)] font-semibold">
          Backend Lead
        </span>
      </div>
    </div>
  );
}

function ProjectVisualFrame({
  project,
  sizes,
  priority = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  if (!project.img || imgError) {
    if (project.slug === "wdm-platform") {
      return <WdmSystemPreview />;
    }

    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#111517] text-center">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-overlay2)]">
          {project.categoryLabel}
        </span>
        <span className="font-[family-name:var(--font-bebas)] text-3xl text-[var(--color-text)] tracking-wide mt-1">
          {project.title}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={project.img}
      alt={project.title}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setImgError(true)}
      className="object-cover object-top"
    />
  );
}

function getExternalUrl(project: Project): string | undefined {
  if (project.liveUrl) return project.liveUrl;
  if (project.link && project.link.startsWith("http")) return project.link;
  return undefined;
}

export function ProjectsStack() {
  const reducedMotion = Boolean(useReducedMotion());

  const flagshipProjects = useMemo(() => {
    const matched = FLAGSHIP_SLUGS.map((slug) =>
      projects.find((p) => p.slug === slug)
    ).filter((p): p is Project => Boolean(p));
    return matched.length > 0 ? matched : projects.slice(0, 4);
  }, []);

  const [spotlightSlug, setSpotlightSlug] = useState<string>(
    flagshipProjects[0]?.slug ?? "wdm-platform"
  );
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [inspectingProject, setInspectingProject] = useState<Project | null>(
    null
  );

  const activeSpotlight =
    flagshipProjects.find((p) => p.slug === spotlightSlug) ??
    flagshipProjects[0];
  const activeSpotlightIdx = flagshipProjects.findIndex(
    (p) => p.slug === activeSpotlight.slug
  );

  const categories: { id: ProjectCategory; label: string; count: number }[] = [
    { id: "all", label: "All Systems", count: projects.length },
    {
      id: "fullstack",
      label: "Full Stack",
      count: projects.filter((p) => p.category === "fullstack").length,
    },
    {
      id: "ai",
      label: "AI & Auto",
      count: projects.filter((p) => p.category === "ai").length,
    },
    {
      id: "backend",
      label: "Backend / Logistics",
      count: projects.filter((p) => p.category === "backend").length,
    },
  ];

  const filteredProjects = useMemo(
    () =>
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const ledgerPreviewProject =
    filteredProjects.find((p) => p.id === hoveredId) ?? filteredProjects[0];

  const handleSpotlightKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next =
        flagshipProjects[(activeSpotlightIdx + 1) % flagshipProjects.length];
      if (next?.slug) setSpotlightSlug(next.slug);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev =
        flagshipProjects[
          (activeSpotlightIdx - 1 + flagshipProjects.length) %
            flagshipProjects.length
        ];
      if (prev?.slug) setSpotlightSlug(prev.slug);
    }
  };

  const spotlightExternalUrl = getExternalUrl(activeSpotlight);

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 md:py-28 px-4 md:px-8 lg:px-12 bg-[#1c2225] border-t border-[var(--color-overlay0)]/30 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto space-y-14 sm:space-y-16">
        {/* Section Header */}
        <header className="space-y-3 max-w-3xl">
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-[var(--color-green)] font-bold">[01]</span>
            <span className="tracking-wide uppercase text-[var(--color-subtext2)] font-semibold text-[11px] sm:text-xs">
              PRODUCTION ARCHITECTURE SHOWCASE
            </span>
          </div>

          <h2 className="text-[clamp(2rem,5.5vw,4.75rem)] font-sans font-black tracking-tight text-[var(--color-text)] uppercase leading-[0.95]">
            Featured Systems
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[var(--color-subtext2)] leading-relaxed max-w-[60ch]">
            Production platforms, logistics engines, and AI workflows. Start with
            the four flagship case studies below or scan the complete systems
            ledger.
          </p>
        </header>

        {/* Part I: Flagship Spotlight Stage */}
        <div
          aria-label="Flagship case studies"
          onKeyDown={handleSpotlightKeyDown}
          className="space-y-5"
        >
          {/* Flagship Selector Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-[var(--color-overlay0)]/30 pb-3">
            <div
              role="tablist"
              aria-label="Select flagship system"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
            >
              {flagshipProjects.map((project, idx) => {
                const isSelected = project.slug === activeSpotlight.slug;
                const shortName = project.title.split(" — ")[0];
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <button
                    key={project.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => project.slug && setSpotlightSlug(project.slug)}
                    className={`relative px-3.5 py-2 rounded-lg font-mono text-xs transition-colors cursor-pointer shrink-0 flex items-center gap-2 ${
                      isSelected
                        ? "text-[var(--color-text)] font-semibold"
                        : "text-[var(--color-overlay2)] hover:text-[var(--color-subtext2)]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : "flagship-tab-pill"}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 34,
                        }}
                        className="absolute inset-0 z-0 rounded-lg bg-[var(--color-surface1)] border border-[var(--color-green)]/35"
                      />
                    )}
                    <span
                      className={`relative z-10 text-[11px] ${
                        isSelected
                          ? "text-[#9ef01a]"
                          : "text-[var(--color-overlay1)]"
                      }`}
                    >
                      {num}
                    </span>
                    <span className="relative z-10 whitespace-nowrap">
                      {shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="hidden md:inline font-mono text-[11px] text-[var(--color-overlay2)] shrink-0">
              USE ← / → KEYS TO SWITCH
            </span>
          </div>

          {/* Split Editorial Showcase */}
          <AnimatePresence mode="wait">
            <motion.article
              key={activeSpotlight.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{
                duration: reducedMotion ? 0.15 : 0.35,
                ease: EASE_OUT_EXPO,
              }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 rounded-2xl border border-[var(--color-overlay0)]/30 bg-[#161a1d]/80 p-5 sm:p-7 md:p-8 items-stretch"
            >
              {/* Left Visual Preview */}
              <div className="lg:col-span-7 flex flex-col gap-3">
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#111517] border border-[var(--color-overlay0)]/30">
                  <ProjectVisualFrame
                    project={activeSpotlight}
                    sizes="(max-width: 1024px) 100vw, 680px"
                    priority
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--color-overlay2)] px-0.5">
                  <span className="uppercase tracking-wider text-[var(--color-green)]">
                    {activeSpotlight.categoryLabel}
                  </span>
                  <span>
                    {activeSpotlight.isPrivate
                      ? "PRIVATE PRODUCTION SYSTEM"
                      : "PUBLIC REPOSITORY"}
                  </span>
                </div>
              </div>

              {/* Right Narrative & Proof */}
              <div className="lg:col-span-5 flex flex-col justify-center gap-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl leading-none text-[#9ef01a] select-none">
                    {String(activeSpotlightIdx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-overlay2)]">
                    FLAGSHIP CASE STUDY
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-sans font-bold tracking-tight text-[var(--color-text)] leading-snug">
                    {activeSpotlight.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-subtext2)] leading-relaxed">
                    {activeSpotlight.des}
                  </p>
                </div>

                {/* Architectural Highlights */}
                <ul className="space-y-2.5 pt-3 border-t border-[var(--color-overlay0)]/20">
                  {activeSpotlight.highlights.slice(0, 3).map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--color-text)]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#9ef01a] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Unified Bottom Bar: Stack Chips (left) + Action Buttons (right) */}
              <div className="lg:col-span-12 pt-4 border-t border-[var(--color-overlay0)]/25 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {activeSpotlight.tags.slice(0, 6).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[var(--color-surface1)]/70 border border-[var(--color-overlay0)]/30 font-mono text-[10.5px] text-[var(--color-subtext2)]"
                    >
                      {tag}
                    </span>
                  ))}
                  {activeSpotlight.tags.length > 6 && (
                    <span className="px-2.5 py-1 rounded-md bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/25 font-mono text-[10.5px] text-[var(--color-overlay2)]">
                      +{activeSpotlight.tags.length - 6} more
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {activeSpotlight.hasCaseStudy && (
                    <Link
                      href={`/projects/${activeSpotlight.slug ?? "wdm-platform"}`}
                      scroll={true}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#9ef01a] hover:bg-[#b5f54c] text-[#141719] font-mono text-xs font-bold tracking-wider uppercase transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => setInspectingProject(activeSpotlight)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[var(--color-surface1)] hover:bg-[var(--color-surface2)] border border-[var(--color-overlay0)]/35 text-[var(--color-text)] font-mono text-xs transition-colors cursor-pointer"
                  >
                    <Code2 className="w-3.5 h-3.5 text-[var(--color-green)]" />
                    <span>Inspect</span>
                  </button>

                  {spotlightExternalUrl && (
                    <a
                      href={spotlightExternalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[var(--color-overlay0)]/35 hover:border-[var(--color-green)]/60 text-[var(--color-subtext2)] hover:text-[var(--color-text)] font-mono text-xs transition-colors"
                    >
                      <span>Live</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Part II: Complete 10-System Filterable Ledger */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[var(--color-overlay0)]/30">
            <div>
              <h3 className="text-lg sm:text-xl font-sans font-bold text-[var(--color-text)]">
                All Production Systems
              </h3>
              <p className="text-xs text-[var(--color-overlay2)] font-mono mt-0.5">
                {filteredProjects.length} of {projects.length} systems indexed
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="overflow-x-auto no-scrollbar flex items-center gap-1 p-1 rounded-xl bg-[#161a1d] border border-[var(--color-overlay0)]/30 self-start md:self-auto">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 ${
                      isActive
                        ? "text-[var(--color-text)] font-semibold"
                        : "text-[var(--color-overlay2)] hover:text-[var(--color-subtext2)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={
                          reducedMotion ? undefined : "ledger-filter-pill"
                        }
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 34,
                        }}
                        className="absolute inset-0 z-0 rounded-lg bg-[var(--color-surface1)] border border-[var(--color-green)]/30"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                    <span
                      className={`relative z-10 text-[10px] tabular-nums ${
                        isActive
                          ? "text-[#9ef01a]"
                          : "text-[var(--color-overlay1)]"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ledger Split: Rows on Left + Sticky Preview Pane on Desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Systems Rows */}
            <div className="lg:col-span-8 divide-y divide-[var(--color-overlay0)]/25 border-y border-[var(--color-overlay0)]/25">
              {filteredProjects.map((project, idx) => {
                const isFocused = ledgerPreviewProject?.id === project.id;
                const externalUrl = getExternalUrl(project);
                const rowNum = String(idx + 1).padStart(2, "0");

                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setHoveredId(project.id)}
                    onFocus={() => setHoveredId(project.id)}
                    className={`group py-4 sm:py-5 px-3 sm:px-4 transition-colors duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isFocused
                        ? "bg-[var(--color-surface0)]/70"
                        : "hover:bg-[var(--color-surface0)]/40"
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums pt-1 shrink-0 transition-colors ${
                          isFocused
                            ? "text-[#9ef01a] font-bold"
                            : "text-[var(--color-overlay1)]"
                        }`}
                      >
                        {rowNum}
                      </span>

                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <h4 className="text-sm sm:text-base font-sans font-bold text-[var(--color-text)] leading-snug">
                            {project.title}
                          </h4>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-green)]">
                            {project.categoryLabel}
                          </span>
                        </div>

                        <p className="text-xs text-[var(--color-subtext2)] leading-relaxed line-clamp-2 max-w-[60ch]">
                          {project.des}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {project.tags.slice(0, 4).map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded bg-[var(--color-surface1)]/60 border border-[var(--color-overlay0)]/25 font-mono text-[10px] text-[var(--color-overlay2)]"
                            >
                              {tag}
                            </span>
                          ))}
                          {project.tags.length > 4 && (
                            <span className="px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-overlay1)]">
                              +{project.tags.length - 4}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Row Actions */}
                    <div className="flex items-center gap-2 shrink-0 pl-7 sm:pl-0">
                      {project.hasCaseStudy ? (
                        <Link
                          href={`/projects/${project.slug ?? "wdm-platform"}`}
                          scroll={true}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-green)]/12 hover:bg-[#9ef01a] border border-[var(--color-green)]/35 hover:border-[#9ef01a] text-[var(--color-green)] hover:text-[#141719] font-mono text-[11px] font-semibold transition-colors whitespace-nowrap"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      ) : externalUrl ? (
                        <a
                          href={externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-surface1)] hover:bg-[var(--color-surface2)] border border-[var(--color-overlay0)]/35 text-[var(--color-text)] font-mono text-[11px] font-semibold transition-colors whitespace-nowrap"
                        >
                          <span>Launch</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--color-overlay0)]/25 text-[var(--color-overlay2)] font-mono text-[10.5px] whitespace-nowrap">
                          <Lock className="w-3 h-3" />
                          <span>Client</span>
                        </span>
                      )}

                      {project.hasCaseStudy && externalUrl && (
                        <a
                          href={externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="Open hosted live site"
                          aria-label={`Open live site for ${project.title}`}
                          className="inline-flex items-center justify-center p-1.5 rounded-lg border border-[var(--color-overlay0)]/30 hover:border-[var(--color-green)]/50 text-[var(--color-overlay2)] hover:text-[var(--color-text)] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setInspectingProject(project)}
                        title="Inspect architecture details"
                        aria-label={`Inspect ${project.title}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--color-overlay0)]/30 hover:border-[var(--color-green)]/50 text-[var(--color-subtext2)] hover:text-[var(--color-text)] font-mono text-[11px] transition-colors cursor-pointer"
                      >
                        <Code2 className="w-3.5 h-3.5 text-[var(--color-green)]" />
                        <span>Inspect</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Sticky Ledger Preview Panel */}
            <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
              {ledgerPreviewProject && (
                <div className="rounded-2xl border border-[var(--color-overlay0)]/30 bg-[#161a1d]/90 p-4 space-y-4">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[var(--color-overlay2)]">
                    <span>SYSTEM PREVIEW</span>
                    <span className="text-[#9ef01a]">
                      {ledgerPreviewProject.hasCaseStudy
                        ? "CASE STUDY READY"
                        : "DEPLOYMENT"}
                    </span>
                  </div>

                  <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#111517] border border-[var(--color-overlay0)]/25">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={ledgerPreviewProject.id}
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 0.4 }}
                        animate={{ opacity: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0.4 }}
                        transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
                        className="w-full h-full relative"
                      >
                        <ProjectVisualFrame
                          project={ledgerPreviewProject}
                          sizes="360px"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-sm font-sans font-bold text-[var(--color-text)] leading-snug">
                      {ledgerPreviewProject.title}
                    </div>
                    <p className="text-xs text-[var(--color-subtext2)] leading-relaxed">
                      {ledgerPreviewProject.highlights[0]}
                    </p>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>

      {/* Architecture inspector modal */}
      <ArchitectureModal
        project={inspectingProject}
        onClose={() => setInspectingProject(null)}
      />
    </section>
  );
}

export default ProjectsStack;
