"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DataFlowStep } from "@/types/case-study";
import { ChevronLeft, ChevronRight, Pause, Play, Radio } from "lucide-react";

interface InteractivePipelineTraceProps {
  slug: string;
  steps: DataFlowStep[];
}

export function InteractivePipelineTrace({
  slug,
  steps,
}: InteractivePipelineTraceProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying || reducedMotion || steps.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % steps.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [isPlaying, reducedMotion, steps.length]);

  if (!steps || steps.length === 0) return null;

  const current = steps[activeIdx] ?? steps[0];

  return (
    <div className="rounded-2xl border border-[var(--color-overlay0)]/35 bg-[#161a1d]/90 overflow-hidden">
      {/* Control Header */}
      <div className="px-5 py-3.5 bg-[var(--color-surface0)]/80 border-b border-[var(--color-overlay0)]/25 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
        <div className="flex items-center gap-2 text-[var(--color-green)] font-semibold">
          <Radio className="w-3.5 h-3.5 text-[#9ef01a]" />
          <span>EXECUTION SEQUENCE TRACE // {slug}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setActiveIdx((prev) => (prev - 1 + steps.length) % steps.length)
            }
            aria-label="Previous stage"
            className="p-1.5 rounded-lg bg-[var(--color-surface1)] border border-[var(--color-overlay0)]/30 hover:border-[var(--color-green)]/50 text-[var(--color-text)] cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#9ef01a]/15 border border-[#9ef01a]/45 text-[#9ef01a] font-semibold cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3 h-3" />
                  <span>PAUSE</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" />
                  <span>SIMULATE</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev + 1) % steps.length)}
            aria-label="Next stage"
            className="p-1.5 rounded-lg bg-[var(--color-surface1)] border border-[var(--color-overlay0)]/30 hover:border-[var(--color-green)]/50 text-[var(--color-text)] cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Live Wire Visualization */}
      <div className="p-5 sm:p-7 bg-[#121618] space-y-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
            className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center"
          >
            {/* Source Node */}
            <div className="md:col-span-3 p-4 rounded-xl bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/40">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-overlay2)] block">
                SOURCE
              </span>
              <span className="font-sans text-sm font-bold text-[var(--color-text)] block mt-1">
                {current.from}
              </span>
            </div>

            {/* Animated Signal Wire */}
            <div className="md:col-span-5 flex flex-col items-center gap-2 py-1">
              <span className="px-2.5 py-1 rounded-md bg-[#9ef01a]/12 border border-[#9ef01a]/35 font-mono text-[10.5px] text-[#9ef01a] text-center">
                {current.protocolOrPayload}
              </span>

              <div className="relative w-full h-3 flex items-center">
                <div className="w-full h-[2px] bg-[var(--color-surface2)] rounded-full overflow-hidden relative">
                  {!reducedMotion && (
                    <motion.div
                      className="h-full w-1/3 bg-[#9ef01a] rounded-full"
                      animate={{ x: ["-100%", "320%"] }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  )}
                </div>
              </div>

              <p className="font-sans text-xs text-[var(--color-subtext2)] text-center leading-snug">
                {current.action}
              </p>
            </div>

            {/* Target Node */}
            <div className="md:col-span-3 p-4 rounded-xl bg-[var(--color-surface0)] border border-[var(--color-green)]/40">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-green)] block">
                DESTINATION
              </span>
              <span className="font-sans text-sm font-bold text-[var(--color-text)] block mt-1">
                {current.to}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Clickable Stage Rail */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 pt-4 border-t border-[var(--color-overlay0)]/20">
          {steps.map((step, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={step.step}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIdx(idx);
                }}
                className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[var(--color-surface1)] border-[#9ef01a]/60 text-[var(--color-text)]"
                    : "bg-[var(--color-surface0)]/50 border-[var(--color-overlay0)]/25 text-[var(--color-overlay2)] hover:border-[var(--color-green)]/40"
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-bold block ${
                    isSelected ? "text-[#9ef01a]" : "text-[var(--color-overlay1)]"
                  }`}
                >
                  STAGE {String(step.step).padStart(2, "0")}
                </span>
                <span className="font-sans text-[11px] font-medium truncate block mt-0.5">
                  {step.from}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
