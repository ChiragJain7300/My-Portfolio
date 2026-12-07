"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRecruiterMode } from "@/components/providers/RecruiterModeContext";
import { NavBar } from "@/components/layout/NavBar";
import { Hero } from "@/components/sections/Hero";
import { ProjectsStack } from "@/components/sections/ProjectsStack";
import { EngineeringLab } from "@/components/sections/EngineeringLab";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { ContactSection } from "@/components/sections/ContactSection";
import { RecruiterTable } from "@/components/sections/RecruiterTable";
import { Table, Sparkles } from "lucide-react";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Home() {
  const reducedMotion = Boolean(useReducedMotion());
  const { recruiterMode, toggleRecruiterMode } = useRecruiterMode();

  return (
    <div className="relative min-h-screen bg-[#1c2225] text-[#adc9bc]">
      <ScrollProgress />
      <NavBar />

      <AnimatePresence mode="wait">
        {recruiterMode ? (
          <motion.div
            key="recruiter-view"
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.99 }
            }
            transition={{
              duration: reducedMotion ? 0.12 : 0.32,
              ease: EASE_OUT_EXPO,
            }}
          >
            <RecruiterTable />
          </motion.div>
        ) : (
          <motion.main
            key="studio-view"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{
              duration: reducedMotion ? 0.12 : 0.32,
              ease: EASE_OUT_EXPO,
            }}
            className="flex flex-col pb-16"
          >
            <Hero />
            <ProjectsStack />
            <EngineeringLab />
            <ExperienceTimeline />
            <ContactSection />
          </motion.main>
        )}
      </AnimatePresence>

      <aside
        aria-label="View mode toggle"
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40"
      >
        <button
          type="button"
          onClick={toggleRecruiterMode}
          className="group flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#161a1d]/92 backdrop-blur-xl border border-[var(--color-green)]/25 hover:border-[#9ef01a]/60 text-xs font-mono text-[#adc9bc] hover:text-[#f8f9e8] transition-colors cursor-pointer active:scale-95"
          title={
            recruiterMode
              ? "Switch back to interactive studio view"
              : "Switch to dense ATS/Recruiter evaluation table"
          }
        >
          {recruiterMode ? (
            <>
              <Sparkles className="w-3.5 h-3.5 text-[#9ef01a] shrink-0" />
              <span className="font-semibold tracking-wider">STUDIO VIEW</span>
              <span className="text-[var(--color-overlay2)] text-xs hidden md:inline">
                [ESC / R]
              </span>
            </>
          ) : (
            <>
              <Table className="w-3.5 h-3.5 text-[#9ef01a] shrink-0" />
              <span className="font-semibold tracking-wider">
                RECRUITER TABLE
              </span>
              <span className="text-[var(--color-overlay2)] text-xs hidden sm:inline">
                [KEY: R]
              </span>
            </>
          )}
        </button>
      </aside>
    </div>
  );
}
