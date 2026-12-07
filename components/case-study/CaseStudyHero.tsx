"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CaseStudy } from "@/types/case-study";
import { getProjectBySlug } from "@/data";
import { ArrowLeft, Check, Copy, ExternalLink } from "lucide-react";

interface CaseStudyHeroProps {
  caseStudy: CaseStudy;
}

export function CaseStudyHero({ caseStudy }: CaseStudyHeroProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [copiedLink, setCopiedLink] = useState(false);
  const [imgError, setImgError] = useState(false);

  const projectRecord = getProjectBySlug(caseStudy.slug);
  const previewImg = projectRecord?.img;

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <header className="space-y-7 pb-10 border-b border-[var(--color-overlay0)]/30">
      {/* Top Breadcrumb & Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono pb-4 border-b border-[var(--color-overlay0)]/25">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/35 hover:border-[var(--color-green)]/50 text-[var(--color-text)] transition-colors"
          aria-label="Back to projects showcase"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[var(--color-green)]" />
          <span>Back to Projects</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {caseStudy.liveUrl && (
            <a
              href={caseStudy.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#9ef01a] hover:bg-[#b5f54c] text-[#141719] font-bold transition-colors"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/35 hover:border-[var(--color-green)]/50 text-[var(--color-subtext2)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
            title="Copy direct URL"
            aria-label={
              copiedLink
                ? "Direct link copied to clipboard"
                : "Copy direct link to clipboard"
            }
          >
            {copiedLink ? (
              <Check className="w-3.5 h-3.5 text-[#9ef01a]" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[var(--color-green)]" />
            )}
            <span>{copiedLink ? "Copied" : "Copy Link"}</span>
          </button>

          <span className="px-2.5 py-1.5 rounded-lg border border-[var(--color-overlay0)]/30 bg-[#161a1d] text-[var(--color-green)] font-semibold">
            {caseStudy.categoryLabel}
          </span>
        </div>
      </div>

      {/* Visual Split Hero: Narrative Left + System Visual Snapshot Right */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0.9, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
      >
        {/* Left Narrative */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--color-green)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9ef01a]" aria-hidden="true" />
            <span className="tracking-wider uppercase">
              CASE STUDY // {caseStudy.slug}
            </span>
          </div>

          <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[var(--color-text)] leading-[1.08]">
            {caseStudy.title}
          </h1>

          <p className="font-sans text-sm sm:text-base text-[var(--color-subtext2)] leading-relaxed max-w-[62ch]">
            {caseStudy.tagline}
          </p>

          {/* Compact Role / Timeline / Ownership / Status Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[var(--color-overlay0)]/25 font-mono text-xs">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-overlay2)] block">
                ROLE
              </span>
              <span className="text-xs sm:text-sm font-sans font-semibold text-[var(--color-text)] mt-0.5 block truncate">
                {caseStudy.role}
              </span>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-overlay2)] block">
                TIMELINE
              </span>
              <span className="text-xs sm:text-sm font-sans font-semibold text-[var(--color-text)] mt-0.5 block truncate">
                {caseStudy.timeline}
              </span>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-overlay2)] block">
                SCOPE
              </span>
              <span className="text-xs sm:text-sm font-sans font-semibold text-[var(--color-text)] mt-0.5 block truncate">
                {caseStudy.teamSize || "Architecture Lead"}
              </span>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-overlay2)] block">
                STATUS
              </span>
              <span className="text-xs sm:text-sm font-sans font-semibold text-[#9ef01a] mt-0.5 block truncate">
                {caseStudy.status === "PRODUCTION_ACTIVE"
                  ? "Production Live"
                  : caseStudy.status === "PROPRIETARY_NDA"
                  ? "Proprietary / NDA"
                  : "Completed"}
              </span>
            </div>
          </div>

          {/* Primary Stack */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1 font-mono text-[11px]">
            {caseStudy.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/30 text-[var(--color-subtext2)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right Visual Preview Frame */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[var(--color-overlay0)]/35 bg-[#161a1d] p-3 space-y-2.5">
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#111517] border border-[var(--color-overlay0)]/25">
              {previewImg && !imgError ? (
                <Image
                  src={previewImg}
                  alt={caseStudy.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  priority
                  onError={() => setImgError(true)}
                  className="object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <span className="font-[family-name:var(--font-bebas)] text-4xl text-[var(--color-text)] tracking-wide">
                    {caseStudy.title.split(" — ")[0]}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-green)] mt-1">
                    {caseStudy.architecture.components.length} Core Subsystems
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between px-1 font-mono text-[10.5px] text-[var(--color-overlay2)]">
              <span>{caseStudy.architecture.components.length} SUBSYSTEMS</span>
              <span>{caseStudy.database.tables.length} DATA MODELS</span>
              <span>{caseStudy.apiArchitecture.endpoints.length} ENDPOINTS</span>
            </div>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
export default CaseStudyHero;
