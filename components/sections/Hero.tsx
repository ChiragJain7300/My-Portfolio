"use client";

import React, { Suspense, useRef } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLenis } from "@/components/providers/LenisProvider";
import { projects } from "@/data";
import { ArrowDown, ArrowUpRight, FileText, Terminal } from "lucide-react";

const HeroScene = dynamic(
  () =>
    import("@/components/sections/HeroScene").then((m) => ({
      default: m.HeroScene,
    })),
  { ssr: false }
);

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const { scrollTo } = useLenis();
  const reducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  const caseStudyCount = projects.filter((p) => p.hasCaseStudy).length;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between items-center px-4 sm:px-8 md:px-12 pt-24 pb-8 overflow-hidden bg-[#141719] select-none"
    >
      {/* Subtle architectural dot matrix + edge vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 opacity-45 bg-[radial-gradient(rgba(203,227,179,0.1)_1px,transparent_1px)] [background-size:44px_44px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[1] bg-[radial-gradient(ellipse_85%_68%_at_50%_48%,transparent_22%,rgba(20,23,25,0.94)_100%)]"
      />

      {/* Interactive 3D Spatial Architecture */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      {/* Top clearance */}
      <div className="w-full h-2 sm:h-6" />

      {/* Centerpiece Editorial Narrative */}
      <motion.div
        style={
          reducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-20 flex flex-col items-center justify-center text-center max-w-5xl mx-auto my-auto space-y-4 sm:space-y-5"
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0.9, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.6, ease: EASE_OUT_EXPO }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#cbe3b3] text-[#141719] font-mono text-xs font-semibold tracking-[0.22em] lowercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#141719]" />
          <span>chiragjain™</span>
        </motion.div>

        <h1 className="overflow-hidden space-y-0.5 sm:space-y-1 font-[family-name:var(--font-bebas)] text-[clamp(2.85rem,7.8vw,6.7rem)] tracking-[0.02em] leading-[0.91] uppercase text-[#f8f9e8] drop-shadow-[0_4px_28px_rgba(0,0,0,0.65)]">
          <motion.span
            initial={reducedMotion ? false : { y: 36, opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.75,
              delay: reducedMotion ? 0 : 0.08,
              ease: EASE_OUT_EXPO,
            }}
            className="block"
          >
            ENGINEERING RESILIENT,
          </motion.span>

          <motion.span
            initial={reducedMotion ? false : { y: 36, opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.75,
              delay: reducedMotion ? 0 : 0.18,
              ease: EASE_OUT_EXPO,
            }}
            className="block text-[#cbe3b3]"
          >
            REACTIVE &amp; INTELLIGENT SYSTEMS
          </motion.span>
        </h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0.85, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
            delay: reducedMotion ? 0 : 0.28,
            ease: EASE_OUT_EXPO,
          }}
          className="font-[family-name:var(--font-cinzel)] font-normal text-xs sm:text-[13px] md:text-sm tracking-[0.34em] text-[#adc9bc] uppercase pt-1"
        >
          FULL STACK ARCHITECTURE · AI AUTOMATION
        </motion.p>

        {/* Primary Actions */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0.85, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
            delay: reducedMotion ? 0 : 0.36,
            ease: EASE_OUT_EXPO,
          }}
          className="flex flex-wrap items-center justify-center gap-3 pt-2"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#projects");
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9ef01a] hover:bg-[#b5f54c] text-[#141719] font-mono text-xs font-bold tracking-wider uppercase transition-colors"
          >
            <span>Explore Systems</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>

          <a
            href="mailto:chiragjain7300@gmail.com?subject=Resume%20Request%20%E2%80%94%20Chirag%20Jain"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1c2225]/90 hover:bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/45 hover:border-[var(--color-green)]/50 text-[var(--color-text)] font-mono text-xs font-semibold tracking-wider transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--color-green)]" />
            <span>Request Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--color-overlay2)]" />
          </a>
        </motion.div>

        {/* Grounded Real-System Index Strip */}
        <div className="inline-flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-5 gap-y-1.5 px-4 sm:px-5 py-2 rounded-full bg-[#141719]/80 backdrop-blur-md border border-[var(--color-overlay0)]/30 font-mono text-[10.5px] sm:text-[11px] text-[var(--color-subtext2)]">
          <button
            type="button"
            onClick={() => scrollTo("#projects")}
            className="hover:text-[#9ef01a] transition-colors cursor-pointer"
          >
            <span className="text-[#9ef01a] font-bold">{projects.length}</span>{" "}
            PRODUCTION SYSTEMS
          </button>
          <span aria-hidden="true" className="text-[var(--color-overlay0)]">
            /
          </span>
          <button
            type="button"
            onClick={() => scrollTo("#projects")}
            className="hover:text-[#9ef01a] transition-colors cursor-pointer"
          >
            <span className="text-[#9ef01a] font-bold">{caseStudyCount}</span>{" "}
            ARCHITECTURE CASE STUDIES
          </button>
          <span aria-hidden="true" className="text-[var(--color-overlay0)]">
            /
          </span>
          <button
            type="button"
            onClick={() => scrollTo("#experience")}
            className="hover:text-[#9ef01a] transition-colors cursor-pointer"
          >
            <span className="text-[#9ef01a] font-bold">4+ YRS</span> IN
            PRODUCTION
          </button>
        </div>
      </motion.div>

      {/* Bottom Editorial Telemetry Rail */}
      <div className="relative z-20 w-full max-w-6xl flex items-center justify-between pt-5 border-t border-[var(--color-overlay0)]/25 text-xs font-mono text-[var(--color-overlay2)]">
        <button
          type="button"
          onClick={() => scrollTo("#projects")}
          className="group flex items-center gap-2 hover:text-white transition-colors cursor-pointer"
        >
          <span className="text-[#9ef01a] font-bold">[00]</span>
          <span className="tracking-widest uppercase font-semibold text-[11px] text-[var(--color-subtext2)] group-hover:text-white">
            SCROLL TO EXPLORE
          </span>
          <ArrowDown className="w-3.5 h-3.5 text-[#9ef01a] transition-transform group-hover:translate-y-1" />
        </button>

        <div className="hidden md:flex items-center gap-2.5 text-[11px] tracking-wider text-[var(--color-subtext1)] font-mono">
          <Terminal className="w-3.5 h-3.5 text-[#9ef01a]" />
          <span>NEXT.JS · NODE.JS · TYPESCRIPT · LLM PIPELINES</span>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-[11px] tracking-widest text-[#9ef01a] font-semibold uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#9ef01a]" />
          <span>OPEN TO ROLES</span>
        </div>
      </div>
    </section>
  );
}
export default Hero;
