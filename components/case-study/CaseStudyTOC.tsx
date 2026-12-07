"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useLenis } from "@/components/providers/LenisProvider";

export interface TOCItem {
  id: string;
  label: string;
  num: string;
  group?: "briefing" | "appendix";
}

export const CASE_STUDY_SECTIONS: TOCItem[] = [
  { id: "overview", label: "Project Overview", num: "01", group: "briefing" },
  { id: "problem", label: "Problem & Solution", num: "02", group: "briefing" },
  { id: "impact", label: "Quantitative Impact", num: "03", group: "briefing" },
  { id: "architecture", label: "System Topology", num: "04", group: "briefing" },
  { id: "decisions", label: "Key Decisions (ADR)", num: "05", group: "briefing" },
  { id: "challenges", label: "Incidents & Fixes", num: "06", group: "briefing" },
  { id: "pipeline-trace", label: "Execution Trace", num: "07", group: "appendix" },
  { id: "database", label: "Database & ERD", num: "08", group: "appendix" },
  { id: "api", label: "API & Contracts", num: "09", group: "appendix" },
  { id: "code", label: "Code Walkthrough", num: "10", group: "appendix" },
  { id: "resilience", label: "Resilience & Security", num: "11", group: "appendix" },
];

interface CaseStudyTOCProps {
  sections?: TOCItem[];
}

export function CaseStudyTOC({
  sections = CASE_STUDY_SECTIONS,
}: CaseStudyTOCProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const { lenis } = useLenis();
  const [activeId, setActiveId] = useState<string>(
    sections[0]?.id || "overview"
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const isNavigatingRef = useRef<boolean>(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const sidebarRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const readingScaleX = reducedMotion ? scrollYProgress : smoothProgress;

  const scrollTo = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;

      isNavigatingRef.current = true;
      setActiveId(id);
      setMobileOpen(false);

      const isDesktop =
        typeof window !== "undefined" && window.innerWidth >= 1280;
      const targetOffset = isDesktop ? 32 : 96;

      const headerEl = el.querySelector("h2") || el;
      const rect = headerEl.getBoundingClientRect();
      const targetY = Math.max(
        0,
        Math.round(window.scrollY + rect.top - targetOffset)
      );

      if (lenis && !reducedMotion) {
        lenis.resize();
        lenis.scrollTo(targetY, {
          immediate: false,
          duration: 0.8,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          onComplete: () => {
            isNavigatingRef.current = false;
          },
        });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }

      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        isNavigatingRef.current = false;
      }, 900);
    },
    [lenis, reducedMotion]
  );

  useEffect(() => {
    const handleScroll = () => {
      if (isNavigatingRef.current) return;

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (isAtBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      const targetLine = window.innerWidth >= 1280 ? 110 : 145;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el) {
          const headerEl = el.querySelector("h2") || el;
          const rect = headerEl.getBoundingClientRect();
          if (rect.top <= targetLine) {
            setActiveId(sections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [sections]);

  useEffect(() => {
    if (!sidebarRef.current) return;
    const activeEl = sidebarRef.current.querySelector<HTMLElement>(
      `[data-toc-id="${activeId}"]`
    );
    if (activeEl) {
      const sidebar = sidebarRef.current;
      const sidebarRect = sidebar.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();

      if (activeRect.top < sidebarRect.top + 20) {
        sidebar.scrollBy({
          top: activeRect.top - sidebarRect.top - 24,
          behavior: "smooth",
        });
      } else if (activeRect.bottom > sidebarRect.bottom - 20) {
        sidebar.scrollBy({
          top: activeRect.bottom - sidebarRect.bottom + 24,
          behavior: "smooth",
        });
      }
    }
  }, [activeId]);

  const activeSection = sections.find((s) => s.id === activeId) || sections[0];
  const briefingSections = sections.filter(
    (s) => s.group === "briefing" || !s.group
  );
  const appendixSections = sections.filter((s) => s.group === "appendix");

  return (
    <>
      {/* Mobile Floating Sticky Header Bar (overlay dropdown prevents layout shift on close) */}
      <div className="xl:hidden sticky top-3 z-30 mb-8 font-sans">
        <div className="bg-[#161a1d]/95 backdrop-blur-md border border-[var(--color-overlay0)]/45 rounded-xl p-2.5 shadow-lg">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-full flex items-center justify-between text-left text-sm text-[var(--color-text)] cursor-pointer min-h-[42px] px-1"
            aria-expanded={mobileOpen}
            aria-label="Toggle Table of Contents"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-xs text-[#9ef01a] font-bold">
                {activeSection?.num}
              </span>
              <span className="text-[var(--color-overlay2)]">/</span>
              <span className="font-medium text-[var(--color-text)] truncate text-sm">
                {activeSection?.label}
              </span>
            </div>
            <span className="font-mono text-xs text-[var(--color-green)] shrink-0 ml-2 px-2.5 py-1 border border-[var(--color-overlay0)]/40 rounded-md">
              {mobileOpen ? "close" : "sections"}
            </span>
          </button>

          <div className="h-0.5 w-full bg-[var(--color-surface1)] rounded-full overflow-hidden mt-1.5">
            <motion.div
              className="h-full bg-[#9ef01a] origin-left"
              style={{ scaleX: readingScaleX }}
            />
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Table of Contents"
            data-lenis-prevent
            className="absolute left-0 right-0 top-full mt-2 bg-[#161a1d]/98 backdrop-blur-xl border border-[var(--color-overlay0)]/50 rounded-xl p-3 shadow-2xl space-y-3 max-h-[65vh] overflow-y-auto [scrollbar-width:thin]"
          >
            <div>
              <div className="px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-green)] font-bold">
                Executive Briefing
              </div>
              <div className="space-y-0.5 mt-1">
                {briefingSections.map((sec) => {
                  const isActive = activeId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      data-toc-id={sec.id}
                      onClick={() => scrollTo(sec.id)}
                      className={`w-full text-left px-3 py-2 text-sm rounded-lg flex items-center gap-3 transition-colors cursor-pointer min-h-[40px] ${
                        isActive
                          ? "bg-[var(--color-surface2)] text-[#9ef01a] font-semibold"
                          : "text-[var(--color-subtext2)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface1)]"
                      }`}
                    >
                      <span className="font-mono text-xs text-[var(--color-overlay2)] w-5">
                        {sec.num}
                      </span>
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {appendixSections.length > 0 && (
              <div className="pt-2 border-t border-[var(--color-overlay0)]/25">
                <div className="px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-overlay2)] font-bold">
                  Technical Appendix
                </div>
                <div className="space-y-0.5 mt-1">
                  {appendixSections.map((sec) => {
                    const isActive = activeId === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        data-toc-id={sec.id}
                        onClick={() => scrollTo(sec.id)}
                        className={`w-full text-left px-3 py-2 text-sm rounded-lg flex items-center gap-3 transition-colors cursor-pointer min-h-[40px] ${
                          isActive
                            ? "bg-[var(--color-surface2)] text-[#9ef01a] font-semibold"
                            : "text-[var(--color-subtext2)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface1)]"
                        }`}
                      >
                        <span className="font-mono text-xs text-[var(--color-overlay2)] w-5">
                          {sec.num}
                        </span>
                        <span>{sec.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </nav>
        )}
      </div>

      {/* Desktop Sticky Sidebar TOC */}
      <aside
        ref={sidebarRef}
        aria-label="Table of Contents"
        data-lenis-prevent
        className="hidden xl:flex flex-col sticky top-8 w-[240px] min-w-[240px] max-w-[240px] shrink-0 font-sans text-sm select-none max-h-[calc(100vh-4rem)] overflow-y-auto pr-1 pb-4 [scrollbar-width:thin] [scrollbar-color:rgba(203,227,179,0.25)_transparent]"
      >
        <div className="pb-3 mb-3 border-b border-[var(--color-overlay0)]/30 shrink-0 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-overlay2)] font-semibold flex items-center justify-between">
            <span>Reading Map</span>
            <span className="text-[#9ef01a] font-bold">
              {activeSection?.num} / {String(sections.length).padStart(2, "0")}
            </span>
          </div>
          <div className="h-0.5 w-full bg-[var(--color-surface1)] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#9ef01a] origin-left"
              style={{ scaleX: readingScaleX }}
            />
          </div>
        </div>

        {/* Group 1: Executive Briefing */}
        <div className="mb-4 shrink-0">
          <div className="px-3 py-1 mb-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-green)] font-semibold">
            Executive Briefing
          </div>

          <ul className="space-y-1 list-none pl-0 w-[230px]">
            {briefingSections.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <li key={sec.id} className="w-[230px]">
                  <button
                    type="button"
                    data-toc-id={sec.id}
                    onClick={() => scrollTo(sec.id)}
                    className={`relative w-[230px] text-left py-2 px-3 rounded-lg transition-colors flex items-baseline gap-2.5 group cursor-pointer ${
                      isActive
                        ? "text-[var(--color-text)] font-semibold"
                        : "text-[var(--color-subtext1)] hover:text-[var(--color-text)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : "toc-active-pill"}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 34,
                        }}
                        className="absolute inset-0 z-0 rounded-lg bg-[var(--color-surface1)] border border-[var(--color-green)]/35"
                      />
                    )}
                    <span
                      className={`relative z-10 font-mono text-xs tabular-nums shrink-0 ${
                        isActive
                          ? "text-[#9ef01a] font-bold"
                          : "text-[var(--color-overlay2)] group-hover:text-[var(--color-subtext2)]"
                      }`}
                    >
                      {sec.num}
                    </span>
                    <span className="relative z-10 text-[13px] leading-tight truncate">
                      {sec.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Group 2: Technical Appendix */}
        {appendixSections.length > 0 && (
          <div className="pt-3 border-t border-[var(--color-overlay0)]/30 shrink-0">
            <div className="px-3 py-1 mb-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-overlay2)] font-semibold">
              Technical Appendix
            </div>

            <ul className="space-y-1 list-none pl-0 w-[230px]">
              {appendixSections.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <li key={sec.id} className="w-[230px]">
                    <button
                      type="button"
                      data-toc-id={sec.id}
                      onClick={() => scrollTo(sec.id)}
                      className={`relative w-[230px] text-left py-2 px-3 rounded-lg transition-colors flex items-baseline gap-2.5 group cursor-pointer ${
                        isActive
                          ? "text-[var(--color-text)] font-semibold"
                          : "text-[var(--color-subtext1)] hover:text-[var(--color-text)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={
                            reducedMotion ? undefined : "toc-active-pill"
                          }
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 34,
                          }}
                          className="absolute inset-0 z-0 rounded-lg bg-[var(--color-surface1)] border border-[var(--color-green)]/35"
                        />
                      )}
                      <span
                        className={`relative z-10 font-mono text-xs tabular-nums shrink-0 ${
                          isActive
                            ? "text-[#9ef01a] font-bold"
                            : "text-[var(--color-overlay2)] group-hover:text-[var(--color-subtext2)]"
                        }`}
                      >
                        {sec.num}
                      </span>
                      <span className="relative z-10 text-[13px] leading-tight truncate">
                        {sec.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </aside>
    </>
  );
}
