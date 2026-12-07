"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { workExperience, WorkExperience } from "@/data";
import { useLenis } from "@/components/providers/LenisProvider";
import { Calendar, CheckCircle2, ArrowUpRight } from "lucide-react";

interface TimelineChapter extends WorkExperience {
  chapterNum: string;
  eraLabel: string;
  chapterId: string;
}

/**
 * Derives a concise display era (e.g. "2025 — NOW", "2023 — 2025", "2022", "2021")
 * strictly from the source duration string in workExperience.
 */
function formatEraLabel(duration: string): string {
  const years = duration.match(/\b(19|20)\d{2}\b/g) ?? [];
  const isPresent = /present/i.test(duration);

  if (years.length >= 2) {
    return years[0] === years[1] ? years[0] : `${years[0]} — ${years[1]}`;
  }
  if (years.length === 1 && isPresent) {
    return `${years[0]} — NOW`;
  }
  if (years.length === 1) {
    return years[0];
  }
  return duration;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function ChapterBlock({
  chapter,
  isActive,
  reducedMotion,
  registerRef,
}: {
  chapter: TimelineChapter;
  isActive: boolean;
  reducedMotion: boolean;
  registerRef: (id: number, el: HTMLElement | null) => void;
}) {
  return (
    <article
      id={chapter.chapterId}
      ref={(el) => registerRef(chapter.id, el)}
      data-chapter-id={chapter.id}
      aria-labelledby={`${chapter.chapterId}-title`}
      className={`relative scroll-mt-28 rounded-2xl border p-5 sm:p-7 md:p-8 transition-[border-color,background-color] duration-300 ${
        isActive
          ? "bg-[var(--color-surface0)]/90 border-[var(--color-green)]/35"
          : "bg-[var(--color-surface0)]/40 border-[var(--color-overlay0)]/25"
      }`}
    >
      {/* Chapter top metadata row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--color-overlay0)]/25">
        <div className="flex items-center gap-2.5 font-mono text-xs">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold tracking-wider transition-colors duration-300 ${
              isActive
                ? "bg-[#9ef01a]/10 border-[#9ef01a]/45 text-[#9ef01a]"
                : "bg-[var(--color-surface1)]/60 border-[var(--color-overlay0)]/30 text-[var(--color-overlay2)]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                isActive ? "bg-[#9ef01a]" : "bg-[var(--color-overlay1)]"
              }`}
            />
            CH.{chapter.chapterNum}
          </span>
          <span className="text-[var(--color-overlay2)] uppercase tracking-wider text-[11px]">
            {chapter.eraLabel}
          </span>
        </div>

        <span className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--color-overlay2)]">
          <Calendar className="w-3.5 h-3.5 text-[var(--color-green)]/80 shrink-0" />
          {chapter.duration}
        </span>
      </div>

      {/* Role + Company */}
      <header className="space-y-1.5 mb-4">
        <h3
          id={`${chapter.chapterId}-title`}
          className="text-lg sm:text-xl md:text-2xl font-sans font-bold tracking-tight text-[var(--color-text)] leading-snug"
        >
          {chapter.title}
        </h3>
        <div className="flex items-center gap-1.5 text-sm font-medium text-[var(--color-green)]">
          <span className="font-mono text-xs text-[var(--color-overlay2)]">@</span>
          <span>{chapter.company}</span>
        </div>
      </header>

      {/* Role overview */}
      <p className="text-sm sm:text-[15px] text-[var(--color-subtext2)] leading-relaxed max-w-[62ch] mb-6">
        {chapter.desc}
      </p>

      {/* Deliverables — open and scannable as part of the story */}
      <div className="space-y-3 mb-6">
        <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-overlay2)]">
          Key Deliverables ({chapter.bullets.length})
        </div>
        <ul className="space-y-2.5">
          {chapter.bullets.map((bullet, bIdx) => (
            <motion.li
              key={bIdx}
              initial={reducedMotion ? false : { opacity: 0.85, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: reducedMotion ? 0 : 0.4,
                delay: reducedMotion ? 0 : Math.min(bIdx * 0.04, 0.2),
                ease: EASE_OUT_EXPO,
              }}
              className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[var(--color-text)]"
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 transition-colors duration-300 ${
                  isActive ? "text-[#9ef01a]" : "text-[var(--color-green)]/70"
                }`}
              />
              <span className="max-w-[62ch]">{bullet}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Stack */}
      <footer className="pt-4 border-t border-[var(--color-overlay0)]/20 flex flex-wrap gap-1.5">
        {chapter.tech.map((tech, tIdx) => (
          <span
            key={tIdx}
            className={`px-2.5 py-1 rounded-md border font-mono text-[11px] transition-colors duration-300 ${
              isActive
                ? "bg-[var(--color-surface1)]/80 border-[var(--color-green)]/25 text-[var(--color-text)]"
                : "bg-[var(--color-surface1)]/40 border-[var(--color-overlay0)]/25 text-[var(--color-subtext1)]"
            }`}
          >
            {tech}
          </span>
        ))}
      </footer>
    </article>
  );
}

export function ExperienceTimeline() {
  const reducedMotion = Boolean(useReducedMotion());
  const { lenis } = useLenis();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<Map<number, HTMLElement>>(new Map());

  const chapters: TimelineChapter[] = React.useMemo(() => {
    const ordered = [...workExperience].reverse();
    return ordered.map((item, idx) => ({
      ...item,
      chapterNum: String(idx + 1).padStart(2, "0"),
      eraLabel: formatEraLabel(item.duration),
      chapterId: `exp-chapter-${item.id}`,
    }));
  }, []);

  const [activeId, setActiveId] = useState<number>(chapters[0]?.id ?? 1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prevIndexRef = useRef<number>(0);

  // Scroll-scrubbed progress across the chapters container
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 30%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const railProgress = reducedMotion ? scrollYProgress : smoothProgress;
  const railScaleY = useTransform(railProgress, [0, 1], [0.06, 1]);
  const mobileBarScaleX = useTransform(railProgress, [0, 1], [0.08, 1]);

  const registerRef = (id: number, el: HTMLElement | null) => {
    if (el) {
      chapterRefs.current.set(id, el);
    } else {
      chapterRefs.current.delete(id);
    }
  };

  // Track which chapter sits near the reading line (roughly 35% from viewport top)
  useEffect(() => {
    let rafId = 0;

    const updateActiveFromScroll = () => {
      rafId = 0;
      const readingLine = window.innerHeight * 0.36;
      let nextChapter = chapters[0];

      for (let i = 0; i < chapters.length; i++) {
        const el = chapterRefs.current.get(chapters[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= readingLine) {
          nextChapter = chapters[i];
        }
      }

      // Snap to last chapter near bottom of the timeline track
      if (trackRef.current) {
        const trackRect = trackRef.current.getBoundingClientRect();
        if (trackRect.bottom <= window.innerHeight * 0.65) {
          nextChapter = chapters[chapters.length - 1];
        }
      }

      if (nextChapter && nextChapter.id !== activeId) {
        const nextIdx = chapters.findIndex((c) => c.id === nextChapter.id);
        setDirection(nextIdx >= prevIndexRef.current ? 1 : -1);
        prevIndexRef.current = nextIdx;
        setActiveId(nextChapter.id);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateActiveFromScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [chapters, activeId]);

  const jumpToChapter = (chapter: TimelineChapter) => {
    const el = chapterRefs.current.get(chapter.id);
    if (!el) return;

    const nextIdx = chapters.findIndex((c) => c.id === chapter.id);
    setDirection(nextIdx >= prevIndexRef.current ? 1 : -1);
    prevIndexRef.current = nextIdx;
    setActiveId(chapter.id);

    const offset = window.innerWidth >= 1024 ? 104 : 132;
    const targetY = Math.max(0, window.scrollY + el.getBoundingClientRect().top - offset);

    if (lenis && !reducedMotion) {
      lenis.scrollTo(targetY, {
        duration: 0.8,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  };

  const activeChapter =
    chapters.find((c) => c.id === activeId) ?? chapters[0];
  const activeIndex = chapters.findIndex((c) => c.id === activeChapter.id);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-16 sm:py-24 md:py-28 px-4 md:px-8 lg:px-12 bg-[#1c2225] border-t border-[var(--color-overlay0)]/30"
    >
      <div className="max-w-6xl mx-auto w-full space-y-10 sm:space-y-14">
        {/* Section Header */}
        <header className="space-y-3 max-w-3xl">
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-[var(--color-green)] font-bold">[03]</span>
            <span className="tracking-wide uppercase text-[var(--color-subtext2)] font-semibold text-[11px] sm:text-xs">
              CHRONOLOGICAL PRODUCTION LOG
            </span>
          </div>

          <h2 className="text-[clamp(2rem,5.5vw,4.75rem)] font-sans font-black tracking-tight text-[var(--color-text)] uppercase leading-[0.95]">
            Engineering Trajectory
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[var(--color-subtext2)] leading-relaxed max-w-[58ch]">
            4+ years shipping enterprise web applications, backend integrations,
            and autonomous LLM orchestration pipelines.
          </p>
        </header>

        {/* Mobile Sticky Era Scrubber */}
        <div className="lg:hidden sticky top-3 z-30 rounded-xl px-4 py-3 bg-[#161a1d]/95 backdrop-blur-md border border-[var(--color-overlay0)]/40 shadow-lg">
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-widest uppercase text-[var(--color-overlay2)]">
                CH.{activeChapter.chapterNum} / {String(chapters.length).padStart(2, "0")} ·{" "}
                <span className="text-[var(--color-green)]">{activeChapter.eraLabel}</span>
              </div>
              <div className="text-sm font-sans font-semibold text-[var(--color-text)] truncate mt-0.5">
                {activeChapter.company}
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {chapters.map((ch) => {
                const selected = ch.id === activeChapter.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(ch)}
                    aria-label={`Jump to ${ch.company} (${ch.eraLabel})`}
                    className={`px-2.5 py-1 rounded-full font-mono text-[11px] border transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#9ef01a]/15 border-[#9ef01a]/60 text-[#9ef01a] font-semibold"
                        : "bg-[var(--color-surface0)] border-[var(--color-overlay0)]/30 text-[var(--color-overlay2)]"
                    }`}
                  >
                    {ch.chapterNum}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-0.5 w-full bg-[var(--color-surface1)] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#9ef01a] origin-left"
              style={{ scaleX: mobileBarScaleX }}
            />
          </div>
        </div>

        {/* Main Split Stage: Sticky Left Era Index + Scrolling Right Chapters */}
        <div
          ref={trackRef}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Desktop Sticky Era Stage */}
          <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-[var(--color-overlay0)]/25 bg-[#161a1d]/70 p-6 xl:p-7 space-y-6">
              {/* Active Chapter Counter + Era Display */}
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-widest uppercase text-[var(--color-overlay2)]">
                  <span>
                    CHAPTER {activeChapter.chapterNum} /{" "}
                    {String(chapters.length).padStart(2, "0")}
                  </span>
                  <span className="text-[#9ef01a]">
                    {activeIndex === 0 ? "CURRENT ERA" : "ARCHIVE"}
                  </span>
                </div>

                {/* Monumental Bebas Neue Era Numeral */}
                <div className="relative overflow-hidden min-h-[4.75rem] flex items-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeChapter.id}
                      initial={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: direction * 22 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: direction * -22 }
                      }
                      transition={{
                        duration: reducedMotion ? 0.15 : 0.35,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="font-[family-name:var(--font-bebas)] text-[clamp(3.25rem,4.5vw,4.75rem)] leading-[0.9] tracking-[0.02em] text-[var(--color-text)] select-none"
                    >
                      {activeChapter.eraLabel}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Active Role Snapshot */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`meta-${activeChapter.id}`}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{
                      duration: reducedMotion ? 0.12 : 0.26,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="space-y-1 pt-1"
                  >
                    <div className="text-base font-sans font-semibold text-[var(--color-green)]">
                      {activeChapter.company}
                    </div>
                    <div className="text-xs font-mono text-[var(--color-subtext2)]">
                      {activeChapter.title}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Scroll-Scrubbed Career Arc Rail + Chapter Jump List */}
              <div className="relative pl-6 pt-2 border-t border-[var(--color-overlay0)]/20">
                {/* Base vertical track + scroll-scrubbed lime rail */}
                <div
                  aria-hidden="true"
                  className="absolute left-2 top-5 bottom-3 w-[2px] bg-[var(--color-surface2)]/70 rounded-full overflow-hidden"
                >
                  <motion.div
                    className="w-full h-full bg-[#9ef01a] origin-top"
                    style={{ scaleY: railScaleY }}
                  />
                </div>

                {/* Chapter selector list */}
                <nav aria-label="Career chapters" className="space-y-1.5 pt-2">
                  {chapters.map((ch) => {
                    const selected = ch.id === activeChapter.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => jumpToChapter(ch)}
                        aria-current={selected ? "step" : undefined}
                        className={`relative w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer flex items-center justify-between gap-3 group ${
                          selected
                            ? "text-[var(--color-text)]"
                            : "text-[var(--color-overlay2)] hover:text-[var(--color-subtext2)]"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId={reducedMotion ? undefined : "active-era-pill"}
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 32,
                            }}
                            className="absolute inset-0 z-0 rounded-lg bg-[var(--color-surface1)]/90 border border-[var(--color-green)]/30"
                          />
                        )}

                        {/* Node dot aligned onto the left rail */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[20px] z-10 w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                            selected
                              ? "bg-[#9ef01a] border-[#9ef01a] scale-110"
                              : "bg-[#1c2225] border-[var(--color-overlay1)] group-hover:border-[var(--color-green)]"
                          }`}
                        />

                        <div className="relative z-10 min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-mono text-[11px] ${
                                selected
                                  ? "text-[#9ef01a] font-semibold"
                                  : "text-[var(--color-overlay1)]"
                              }`}
                            >
                              {ch.chapterNum}
                            </span>
                            <span className="text-xs font-sans font-semibold truncate">
                              {ch.company}
                            </span>
                          </div>
                          <div className="font-mono text-[10px] text-[var(--color-overlay2)] truncate mt-0.5 pl-6">
                            {ch.eraLabel}
                          </div>
                        </div>

                        <ArrowUpRight
                          className={`relative z-10 w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                            selected
                              ? "text-[#9ef01a] translate-x-0 opacity-100"
                              : "opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0"
                          }`}
                        />
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </aside>

          {/* Scrolling Right Chapters */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-12">
            {chapters.map((chapter) => (
              <ChapterBlock
                key={chapter.id}
                chapter={chapter}
                isActive={chapter.id === activeChapter.id}
                reducedMotion={reducedMotion}
                registerRef={registerRef}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
