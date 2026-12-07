"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useLenis } from "@/components/providers/LenisProvider";
import { CaseStudy } from "@/types/case-study";
import { CaseStudyHero } from "./CaseStudyHero";
import { CaseStudyTOC } from "./CaseStudyTOC";
import { QuantitativeImpact } from "./QuantitativeImpact";
import { IndentedTree } from "./IndentedTree";
import { DatabaseExplorer } from "./DatabaseExplorer";
import { CodeWalkthrough } from "./CodeWalkthrough";
import { ApiExplorer } from "./ApiExplorer";
import { DecisionMatrix } from "./DecisionMatrix";
import { SystemArchitectureDiagram } from "./visual/SystemArchitectureDiagram";
import { SetDifferenceDiagram } from "./visual/SetDifferenceDiagram";
import { DatabaseERD } from "./visual/DatabaseERD";
import { WdmIngestionTrace } from "./visual/WdmIngestionTrace";
import { InteractiveTopologyGraph } from "./visual/InteractiveTopologyGraph";
import { InteractivePipelineTrace } from "./visual/InteractivePipelineTrace";
import { DynamicDatabaseERD } from "./visual/DynamicDatabaseERD";
import { TokenRefreshVisualizer } from "@/components/lab/TokenRefreshVisualizer";
import { SectionReveal } from "./SectionReveal";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ShieldCheck,
  Users,
} from "lucide-react";

interface CaseStudyViewProps {
  caseStudy: CaseStudy;
  prevSlug?: string;
  nextSlug?: string;
}

function SectionHeading({ num, title }: { num: string; title: string }) {
  return (
    <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[var(--color-overlay0)]/30">
      <span className="font-mono text-xs font-bold text-[#9ef01a] px-2.5 py-1 rounded-md border border-[#9ef01a]/35 bg-[#9ef01a]/10">
        {num}
      </span>
      <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-text)]">
        {title}
      </h2>
    </div>
  );
}

export function CaseStudyView({
  caseStudy,
  prevSlug,
  nextSlug,
}: CaseStudyViewProps) {
  const { lenis } = useLenis();
  const isWdm = caseStudy.slug === "wdm-platform";

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
      lenis.resize();
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const t1 = setTimeout(() => lenis?.resize(), 150);
    const t2 = setTimeout(() => lenis?.resize(), 500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [lenis, caseStudy.slug]);

  const capabilityTreeNodes = caseStudy.capabilities.map((cat) => ({
    label: cat.category,
    badge: "SUBSYSTEM",
    badgeColor: "var(--color-green)",
    children: cat.items.map((item) => ({ label: item })),
  }));

  return (
    <article className="font-sans text-sm text-[var(--color-subtext2)] select-text pb-24">
      {/* Hero */}
      <CaseStudyHero caseStudy={caseStudy} />

      {/* Main 2-Column Reading Shell */}
      <div className="grid grid-cols-1 xl:grid-cols-[240px_minmax(0,1fr)] gap-10 xl:gap-14 pt-8 sm:pt-12 items-start">
        <CaseStudyTOC />

        <div className="min-w-0">
          {/* 01 / Project Overview */}
          <section
            id="overview"
            className="scroll-mt-8 pt-2 pb-12 sm:pb-16 border-b border-[var(--color-overlay0)]/30"
          >
            <SectionReveal>
              <SectionHeading num="01" title="Project Overview & Context" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 space-y-4 text-sm sm:text-base leading-[1.75] text-[var(--color-subtext2)] max-w-[68ch]">
                  <p>{caseStudy.executiveSummary.overview}</p>
                  <p>{caseStudy.executiveSummary.businessContext}</p>
                </div>

                <aside className="lg:col-span-4 rounded-2xl border border-[var(--color-overlay0)]/30 bg-[#161a1d]/85 p-5 space-y-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-green)] font-semibold">
                    <Users className="w-3.5 h-3.5" />
                    <span>Target Users &amp; Operators</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
                    {caseStudy.executiveSummary.targetUsers}
                  </p>
                  <div className="pt-3 border-t border-[var(--color-overlay0)]/20 grid grid-cols-2 gap-3 font-mono text-[11px]">
                    <div>
                      <span className="text-[var(--color-overlay2)] block text-[10px]">
                        SUBSYSTEMS
                      </span>
                      <span className="text-[#9ef01a] font-bold text-base">
                        {caseStudy.architecture.components.length}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--color-overlay2)] block text-[10px]">
                        PIPELINE STAGES
                      </span>
                      <span className="text-[var(--color-text)] font-bold text-base">
                        {caseStudy.architecture.dataFlowSteps.length}
                      </span>
                    </div>
                  </div>
                </aside>
              </div>
            </SectionReveal>
          </section>

          {/* 02 / Problem & Solution Bridge */}
          <section
            id="problem"
            className="scroll-mt-8 pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-[var(--color-overlay0)]/30"
          >
            <SectionReveal>
              <SectionHeading num="02" title="Problem & Engineered Solution" />

              <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-stretch">
                <div className="md:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#161a1d]/90 border border-[var(--color-red)]/35 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[var(--color-red)]">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Core Bottleneck</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--color-subtext2)]">
                    {caseStudy.executiveSummary.coreProblem}
                  </p>
                </div>

                <div className="md:col-span-1 flex items-center justify-center py-1">
                  <div className="w-9 h-9 rounded-full bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/40 flex items-center justify-center text-[#9ef01a] rotate-90 md:rotate-0">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="md:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#161a1d]/90 border border-[#9ef01a]/40 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#9ef01a]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Architectural Resolution</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--color-text)]">
                    {caseStudy.executiveSummary.solutionStatement}
                  </p>
                </div>
              </div>
            </SectionReveal>
          </section>

          {/* 03 / Quantitative Impact */}
          <section
            id="impact"
            className="scroll-mt-8 pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-[var(--color-overlay0)]/30"
          >
            <SectionReveal>
              <SectionHeading num="03" title="Quantitative Engineering Impact" />
              <QuantitativeImpact metrics={caseStudy.impactMetrics} />
            </SectionReveal>
          </section>

          {/* 04 / System Topology */}
          <section
            id="architecture"
            className="scroll-mt-8 pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-[var(--color-overlay0)]/30"
          >
            <SectionReveal>
              <SectionHeading num="04" title="System Architecture & Topology" />

              <p className="text-sm sm:text-base leading-[1.75] text-[var(--color-subtext2)] max-w-[70ch] mb-7">
                {caseStudy.architecture.summary}
              </p>

              {isWdm ? (
                <SystemArchitectureDiagram />
              ) : (
                <InteractiveTopologyGraph
                  title={caseStudy.title}
                  components={caseStudy.architecture.components}
                  dataFlowSteps={caseStudy.architecture.dataFlowSteps}
                />
              )}
            </SectionReveal>
          </section>

          {/* 05 / Architectural Decision Records */}
          <section
            id="decisions"
            className="scroll-mt-8 pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-[var(--color-overlay0)]/30"
          >
            <SectionReveal>
              <SectionHeading
                num="05"
                title="Pivotal Engineering Decisions (ADR)"
              />
              <DecisionMatrix decisions={caseStudy.decisions} />
            </SectionReveal>
          </section>

          {/* 06 / Production Incidents & Solutions */}
          <section
            id="challenges"
            className="scroll-mt-8 pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-[var(--color-overlay0)]/30"
          >
            <SectionReveal>
              <SectionHeading
                num="06"
                title="Production Incidents & Solutions"
              />

              <div className="space-y-6">
                {caseStudy.challenges.map((chal, i) => (
                  <div
                    key={i}
                    className="p-5 sm:p-6 bg-[#161a1d]/90 border border-[var(--color-overlay0)]/35 rounded-2xl space-y-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--color-overlay0)]/25">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#9ef01a] font-semibold">
                          INCIDENT 0{i + 1}
                        </span>
                        <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--color-text)] mt-0.5">
                          {chal.title}
                        </h3>
                      </div>

                      <span className="font-mono text-[11px] text-[var(--color-overlay2)] px-2.5 py-1 rounded-md bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/30 self-start sm:self-auto">
                        {chal.difficulty}
                      </span>
                    </div>

                    {/* 4-Stage Cause-to-Effect Flow */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                      <div className="p-4 bg-[var(--color-surface0)]/75 border border-[var(--color-overlay0)]/30 rounded-xl space-y-2">
                        <span className="font-mono text-[10px] font-bold uppercase text-[var(--color-red)] block">
                          01 // SITUATION
                        </span>
                        <p className="text-[var(--color-subtext2)] leading-relaxed">
                          {chal.problem}
                        </p>
                      </div>

                      <div className="p-4 bg-[var(--color-surface0)]/75 border border-[var(--color-overlay0)]/30 rounded-xl space-y-2">
                        <span className="font-mono text-[10px] font-bold uppercase text-[var(--color-purple)] block">
                          02 // ROOT CAUSE
                        </span>
                        <p className="text-[var(--color-subtext2)] leading-relaxed">
                          {chal.investigation}
                        </p>
                      </div>

                      <div className="p-4 bg-[var(--color-surface0)]/75 border border-[var(--color-overlay0)]/30 rounded-xl space-y-2">
                        <span className="font-mono text-[10px] font-bold uppercase text-[var(--color-green)] block">
                          03 // IMPLEMENTED FIX
                        </span>
                        <p className="text-[var(--color-subtext2)] leading-relaxed">
                          {chal.solution}
                        </p>
                      </div>

                      <div className="p-4 bg-[var(--color-surface0)] border border-[#9ef01a]/35 rounded-xl space-y-2">
                        <span className="font-mono text-[10px] font-bold uppercase text-[#9ef01a] block">
                          04 // OUTCOME
                        </span>
                        <p className="text-[var(--color-text)] font-medium leading-relaxed">
                          {chal.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </section>

          {/* Editorial Boundary: Part II */}
          <div className="my-12 sm:my-14 py-5 px-6 rounded-2xl bg-[#161a1d] border border-[var(--color-overlay0)]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#9ef01a] font-semibold">
                PART II // TECHNICAL APPENDIX
              </span>
              <h3 className="font-sans text-lg sm:text-xl font-bold text-[var(--color-text)] mt-1">
                Execution Traces, Schemas, API Contracts &amp; Source Walkthrough
              </h3>
            </div>
            <span className="font-mono text-xs text-[var(--color-overlay2)] shrink-0">
              SECTIONS 07 — 11
            </span>
          </div>

          {/* 07 / Pipeline & Execution Trace */}
          <section
            id="pipeline-trace"
            className="scroll-mt-8 pt-4 pb-12 sm:pb-16 border-b border-[var(--color-overlay0)]/30"
          >
            <SectionReveal>
              <SectionHeading
                num="07"
                title={
                  isWdm
                    ? "Operational Ingestion Pipeline & Execution Trace"
                    : "Pipeline & Operational Execution Trace"
                }
              />

              {isWdm ? (
                <div className="space-y-10">
                  <WdmIngestionTrace />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--color-text)]">
                        Set-Difference Reconciliation (A \ B)
                      </h3>
                      <span className="font-mono text-xs text-[var(--color-green)] hidden sm:inline">
                        [O(n) In-Memory Delta]
                      </span>
                    </div>
                    <SetDifferenceDiagram />
                  </div>
                </div>
              ) : (
                <InteractivePipelineTrace
                  slug={caseStudy.slug}
                  steps={caseStudy.architecture.dataFlowSteps}
                />
              )}
            </SectionReveal>
          </section>

          {/* 08 / Database Design & ERD */}
          <section
            id="database"
            className="scroll-mt-8 pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-[var(--color-overlay0)]/30"
          >
            <SectionReveal>
              <SectionHeading num="08" title="Database Design & Schema" />

              <div className="space-y-8">
                {isWdm ? (
                  <DatabaseERD />
                ) : (
                  <DynamicDatabaseERD
                    engine={caseStudy.database.engine}
                    tables={caseStudy.database.tables}
                  />
                )}
                <DatabaseExplorer
                  engine={caseStudy.database.engine}
                  designPhilosophy={caseStudy.database.designPhilosophy}
                  tables={caseStudy.database.tables}
                />
              </div>
            </SectionReveal>
          </section>

          {/* 09 / API & Integrations */}
          <section
            id="api"
            className="scroll-mt-8 pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-[var(--color-overlay0)]/30"
          >
            <SectionReveal>
              <SectionHeading
                num="09"
                title="API Architecture & Integrations"
              />
              <ApiExplorer
                summary={caseStudy.apiArchitecture.summary}
                endpoints={caseStudy.apiArchitecture.endpoints}
              />
            </SectionReveal>
          </section>

          {/* 10 / Production Code Implementation */}
          <section
            id="code"
            className="scroll-mt-8 pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-[var(--color-overlay0)]/30"
          >
            <SectionReveal>
              <SectionHeading num="10" title="Production Code Walkthrough" />
              <CodeWalkthrough
                summary={caseStudy.codeWalkthrough.summary}
                snippets={caseStudy.codeWalkthrough.snippets}
              />
            </SectionReveal>
          </section>

          {/* 11 / Subsystems, Resilience & Security */}
          <section
            id="resilience"
            className="scroll-mt-8 pt-10 sm:pt-14 pb-16"
          >
            <SectionReveal>
              <SectionHeading
                num="11"
                title="Subsystems, Resilience & Security"
              />

              <div className="space-y-10">
                <div className="space-y-4">
                  <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--color-text)]">
                    Modular Subsystems Tree
                  </h3>
                  <IndentedTree
                    title={`${caseStudy.title} Subsystems`}
                    nodes={capabilityTreeNodes}
                  />
                </div>

                {/* Resilience Mechanisms */}
                {caseStudy.resilienceAndRecovery &&
                  caseStudy.resilienceAndRecovery.mechanisms.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-[var(--color-overlay0)]/20">
                      <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--color-text)]">
                        Fault Isolation &amp; Recovery Boundaries
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {caseStudy.resilienceAndRecovery.mechanisms.map(
                          (mech, i) => (
                            <div
                              key={i}
                              className="p-5 bg-[#161a1d]/90 border border-[var(--color-overlay0)]/35 rounded-2xl flex flex-col justify-between gap-3"
                            >
                              <div className="space-y-2">
                                <span className="font-mono text-[10px] uppercase text-[#9ef01a] font-semibold">
                                  BOUNDARY 0{i + 1}
                                </span>
                                <h4 className="font-sans text-sm font-bold text-[var(--color-text)]">
                                  {mech.name}
                                </h4>
                                <p className="text-xs text-[var(--color-subtext2)] leading-relaxed">
                                  {mech.problem}
                                </p>
                              </div>
                              <div className="pt-3 border-t border-[var(--color-overlay0)]/20 text-xs text-[var(--color-green)] leading-relaxed">
                                {mech.recoveryScenario}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                {/* Security & Access Control Visual Grid */}
                {caseStudy.security.measures.length > 0 && (
                  <div className="space-y-4 pt-4 border-t border-[var(--color-overlay0)]/20">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#9ef01a]" />
                      <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--color-text)]">
                        Security &amp; Access Control Controls
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {caseStudy.security.measures.map((measure, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-[var(--color-surface0)]/75 border border-[var(--color-overlay0)]/30 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-sans text-sm font-bold text-[var(--color-text)]">
                              {measure.title}
                            </span>
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#9ef01a]/12 border border-[#9ef01a]/35 text-[#9ef01a] shrink-0">
                              {measure.implemented ? "ENFORCED" : "PLANNED"}
                            </span>
                          </div>
                          <p className="text-xs text-[var(--color-subtext2)] leading-relaxed">
                            {measure.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Interactive Concurrency Simulation */}
                {(isWdm ||
                  caseStudy.architecture.interactiveType ===
                    "token-concurrency") && (
                  <div className="space-y-4 pt-4 border-t border-[var(--color-overlay0)]/20">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="font-sans text-base sm:text-lg font-bold text-[var(--color-text)]">
                          Single-Flight Token Mutex Simulation
                        </h3>
                        <p className="text-xs text-[var(--color-subtext2)] mt-0.5">
                          Interactive demonstration of single-flight token locking
                          preventing duplicate refresh calls.
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[#9ef01a] shrink-0">
                        INTERACTIVE LAB
                      </span>
                    </div>

                    <div className="border border-[var(--color-overlay0)]/35 bg-[var(--color-base)] p-3.5 rounded-2xl overflow-hidden">
                      <TokenRefreshVisualizer activeMode="single-flight" />
                    </div>
                  </div>
                )}
              </div>
            </SectionReveal>
          </section>

          {/* Footer Pagination */}
          <footer className="pt-10 border-t border-[var(--color-overlay0)]/35 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            {prevSlug ? (
              <Link
                href={`/projects/${prevSlug}`}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/35 hover:border-[var(--color-green)]/50 text-[var(--color-text)] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[var(--color-green)]" />
                <span>{prevSlug}</span>
              </Link>
            ) : (
              <div />
            )}

            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/35 hover:border-[var(--color-green)]/50 text-[var(--color-green)] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>All Systems</span>
            </Link>

            {nextSlug ? (
              <Link
                href={`/projects/${nextSlug}`}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[var(--color-surface0)] border border-[var(--color-overlay0)]/35 hover:border-[var(--color-green)]/50 text-[var(--color-text)] transition-colors"
              >
                <span>{nextSlug}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--color-green)]" />
              </Link>
            ) : (
              <div />
            )}
          </footer>
        </div>
      </div>
    </article>
  );
}
export default CaseStudyView;
