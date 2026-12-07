"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { projects, Project, developerProfile } from "@/data";
import { ArchitectureModal } from "@/components/modals/ArchitectureModal";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Lock,
  Search,
  X,
} from "lucide-react";
import { useRecruiterMode } from "@/components/providers/RecruiterModeContext";

export function RecruiterTable() {
  const reducedMotion = Boolean(useReducedMotion());
  const { toggleRecruiterMode } = useRecruiterMode();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [inspectingProject, setInspectingProject] = useState<Project | null>(
    null
  );

  const categories = [
    { id: "all", label: "ALL SYSTEMS" },
    { id: "fullstack", label: "FULL STACK / SSR" },
    { id: "ai", label: "AI / LLM AUTOMATION" },
    { id: "backend", label: "BACKEND & CONCURRENCY" },
  ];

  const filteredProjects = projects.filter((p) => {
    const matchesCategory =
      selectedCategory === "all" || p.category === selectedCategory;
    const matchesQuery =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.des.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#1c2225] text-[#adc9bc] px-4 md:px-8 lg:px-16 pt-28 pb-20">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Recruiter Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-[#161a1d] border border-[var(--color-overlay0)]/30">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-overlay2)] mb-1">
              <span className="text-[#9ef01a] font-bold">
                RECRUITER &amp; CTO EVALUATION MATRIX
              </span>
              <span>·</span>
              <span>DENSE DATA VIEW</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold font-sans text-[var(--color-text)]">
              {developerProfile.name} — Technical Competency Ledger
            </h1>
            <p className="text-xs font-mono text-[var(--color-overlay2)] mt-1">
              {developerProfile.primaryFocus} · {developerProfile.yearsInProd}{" "}
              in production
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="mailto:chiragjain7300@gmail.com?subject=Direct%20Interview%20Request%20%E2%80%94%20Chirag%20Jain"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#9ef01a] hover:bg-[#b5f54c] text-[#141719] font-mono text-xs font-bold transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>REQUEST RESUME / INTERVIEW</span>
            </a>

            <button
              type="button"
              onClick={toggleRecruiterMode}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/40 hover:border-[var(--color-green)]/50 font-mono text-xs text-[var(--color-text)] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>RETURN TO STUDIO</span>
            </button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#161a1d] border border-[var(--color-overlay0)]/30">
            {categories.map((c) => {
              const isSelected = selectedCategory === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCategory(c.id)}
                  className={`relative px-3 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "text-[#141719] font-bold"
                      : "text-[var(--color-subtext2)] hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={
                        reducedMotion ? undefined : "recruiter-cat-pill"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 z-0 rounded-lg bg-[#9ef01a]"
                    />
                  )}
                  <span className="relative z-10">{c.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-[var(--color-overlay2)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search stack or features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#161a1d] border border-[var(--color-overlay0)]/40 rounded-lg pl-9 pr-3 py-2 text-xs font-mono text-[var(--color-text)] placeholder:text-[var(--color-overlay2)] focus:outline-none focus:border-[#9ef01a]"
            />
          </div>
        </div>

        {/* Dense Table */}
        <div className="overflow-x-auto rounded-2xl border border-[var(--color-overlay0)]/30 bg-[#161a1d]/90">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--color-overlay0)]/30 bg-[var(--color-surface0)]/80 font-mono text-xs text-[var(--color-green)]">
                <th className="py-3.5 px-4">SYS_ID</th>
                <th className="py-3.5 px-4">SYSTEM / PLATFORM</th>
                <th className="py-3.5 px-4">SPECIALIZATION</th>
                <th className="py-3.5 px-4">PRIMARY STACK</th>
                <th className="py-3.5 px-4">DEPLOYMENT</th>
                <th className="py-3.5 px-4 text-right">INSPECT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-overlay0)]/20 font-mono text-xs">
              {filteredProjects.map((proj) => (
                <tr
                  key={proj.id}
                  onClick={() => setInspectingProject(proj)}
                  className="hover:bg-[var(--color-surface0)]/60 transition-colors cursor-pointer group"
                >
                  <td className="py-4 px-4 text-[#9ef01a] font-bold">
                    PROJ_{String(proj.id).padStart(2, "0")}
                  </td>

                  <td className="py-4 px-4">
                    <div className="font-sans font-semibold text-[var(--color-text)] group-hover:text-[#9ef01a] transition-colors text-sm">
                      {proj.title}
                    </div>
                    <div className="font-mono text-[var(--color-overlay2)] text-[11px] line-clamp-1 mt-0.5">
                      {proj.highlights[0]}
                    </div>
                  </td>

                  <td className="py-4 px-4 text-[var(--color-subtext2)]">
                    <span className="px-2 py-0.5 rounded bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/30 text-[11px]">
                      {proj.categoryLabel}
                    </span>
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {proj.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-1.5 py-0.5 rounded bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/25 text-[10px] text-[var(--color-subtext2)]"
                        >
                          {tag}
                        </span>
                      ))}
                      {proj.tags.length > 3 && (
                        <span className="text-[10px] text-[var(--color-overlay2)]">
                          +{proj.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    {proj.isPrivate ? (
                      <span className="flex items-center gap-1 text-[var(--color-yellow)] text-[11px]">
                        <Lock className="w-3 h-3" /> CLIENT NDA
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[#9ef01a] text-[11px]">
                        <CheckCircle2 className="w-3 h-3" /> VERIFIED LIVE
                      </span>
                    )}
                  </td>

                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {(proj.liveUrl ||
                        (proj.link && proj.link.startsWith("http"))) && (
                        <a
                          href={proj.liveUrl || proj.link}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#9ef01a] text-[#141719] hover:bg-[#b5f54c] font-bold transition-colors text-[11px]"
                          title="Open Hosted Live Site"
                        >
                          <span>LIVE</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {proj.hasCaseStudy && (
                        <Link
                          href={`/projects/${proj.slug || "wdm-platform"}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[var(--color-green)]/12 border border-[var(--color-green)]/35 text-[var(--color-green)] hover:bg-[var(--color-green)] hover:text-[#141719] transition-colors text-[11px]"
                        >
                          <span>CASE STUDY</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setInspectingProject(proj);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/35 hover:border-[#9ef01a]/50 text-[var(--color-text)] transition-colors cursor-pointer"
                      >
                        <span>BLUEPRINT</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Quick Contact Strip */}
        <div className="p-5 rounded-2xl border border-[var(--color-overlay0)]/30 bg-[#161a1d] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--color-overlay2)]">
          <div>
            <span>EMAIL: </span>
            <a
              href="mailto:chiragjain7300@gmail.com"
              className="text-[var(--color-green)] hover:underline ml-1"
            >
              chiragjain7300@gmail.com
            </a>
          </div>
          <div>
            <span>GITHUB: </span>
            <a
              href="https://github.com/ChiragJain7300"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-green)] hover:underline ml-1"
            >
              ChiragJain7300
            </a>
          </div>
          <div>
            <span>LINKEDIN: </span>
            <a
              href="https://www.linkedin.com/in/chirag-jain-7300"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-green)] hover:underline ml-1"
            >
              chirag-jain-7300
            </a>
          </div>
        </div>
      </div>

      {/* Architecture Modal */}
      <ArchitectureModal
        project={inspectingProject}
        onClose={() => setInspectingProject(null)}
      />
    </div>
  );
}
