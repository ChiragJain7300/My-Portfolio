"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArchitectureComponent, DataFlowStep } from "@/types/case-study";
import { ArrowRight, Cpu, Layers, ShieldAlert } from "lucide-react";

interface InteractiveTopologyGraphProps {
  title: string;
  components: ArchitectureComponent[];
  dataFlowSteps: DataFlowStep[];
}

export function InteractiveTopologyGraph({
  title,
  components,
  dataFlowSteps,
}: InteractiveTopologyGraphProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!components || components.length === 0) return null;

  const activeComp = components[selectedIdx] ?? components[0];

  // Find flow steps related to the selected component by keyword overlap or fallback index
  const activeTokens = activeComp.name
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 3);

  const matchingFlows = dataFlowSteps.filter((step) => {
    const hay = `${step.from} ${step.to} ${step.action}`.toLowerCase();
    return activeTokens.some((tok) => hay.includes(tok));
  });

  const displayedFlows =
    matchingFlows.length > 0
      ? matchingFlows.slice(0, 3)
      : dataFlowSteps.slice(0, 2);

  return (
    <div className="rounded-2xl border border-[var(--color-overlay0)]/35 bg-[#161a1d]/90 overflow-hidden">
      {/* Top Toolbar */}
      <div className="px-5 py-3.5 bg-[var(--color-surface0)]/80 border-b border-[var(--color-overlay0)]/25 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center gap-2 text-[var(--color-green)] font-semibold">
          <Layers className="w-3.5 h-3.5" />
          <span>INTERACTIVE SYSTEM TOPOLOGY // {title.split(" — ")[0]}</span>
        </div>
        <span className="text-[11px] text-[var(--color-overlay2)]">
          CLICK ANY NODE TO INSPECT I/O &amp; FAULT ISOLATION
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive Node Graph Canvas */}
        <div className="lg:col-span-7 p-5 sm:p-6 relative bg-[#121618] border-b lg:border-b-0 lg:border-r border-[var(--color-overlay0)]/25">
          {/* Subtle architectural dot canvas */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-35 pointer-events-none bg-[radial-gradient(rgba(203,227,179,0.16)_1px,transparent_1px)] [background-size:22px_22px]"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {components.map((comp, idx) => {
              const isSelected = idx === selectedIdx;
              const nodeNum = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-pressed={isSelected}
                  className={`relative text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? "bg-[var(--color-surface0)] border-[#9ef01a]/70 text-[var(--color-text)]"
                      : "bg-[#161a1d]/90 border-[var(--color-overlay0)]/30 text-[var(--color-subtext2)] hover:border-[var(--color-green)]/40"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={
                        reducedMotion ? undefined : "topology-active-ring"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-[#9ef01a]/50"
                    />
                  )}

                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span
                      className={`px-2 py-0.5 rounded border uppercase tracking-wider shrink-0 whitespace-nowrap ${
                        isSelected
                          ? "bg-[#9ef01a]/15 border-[#9ef01a]/50 text-[#9ef01a] font-bold"
                          : "bg-[var(--color-surface1)]/60 border-[var(--color-overlay0)]/30 text-[var(--color-overlay2)]"
                      }`}
                    >
                      NODE {nodeNum}
                    </span>
                    <span className="text-[var(--color-overlay2)] uppercase truncate">
                      {comp.type}
                    </span>
                  </div>

                  <div>
                    <div className="font-sans text-sm font-bold text-[var(--color-text)] leading-snug">
                      {comp.name}
                    </div>
                    <div className="font-mono text-[10.5px] text-[var(--color-green)]/90 truncate mt-1">
                      {comp.tech}
                    </div>
                  </div>

                  {/* Connector visual indicator */}
                  <div className="flex items-center justify-between pt-2 border-t border-[var(--color-overlay0)]/20 font-mono text-[10px] text-[var(--color-overlay2)]">
                    <span className="truncate">
                      {comp.inputs ? `IN: ${comp.inputs.split(",")[0]}` : "ACTIVE MODULE"}
                    </span>
                    <ArrowRight
                      className={`w-3 h-3 shrink-0 transition-transform ${
                        isSelected
                          ? "text-[#9ef01a] translate-x-0.5"
                          : "text-[var(--color-overlay1)]"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Node Inspector Panel */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5 bg-[#161a1d]/95">
          <div className="space-y-4">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#9ef01a] font-bold">
                NODE {String(selectedIdx + 1).padStart(2, "0")} INSPECTOR
              </span>
              <span className="text-[var(--color-overlay2)] uppercase">
                {activeComp.type}
              </span>
            </div>

            <div>
              <h3 className="font-sans text-lg font-bold text-[var(--color-text)]">
                {activeComp.name}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[var(--color-subtext2)] leading-relaxed mt-2">
                {activeComp.role}
              </p>
            </div>

            {/* I/O Contract Strip */}
            {(activeComp.inputs || activeComp.outputs) && (
              <div className="grid grid-cols-1 gap-2.5 p-3.5 rounded-xl bg-[var(--color-surface0)]/80 border border-[var(--color-overlay0)]/25 font-mono text-[11px]">
                {activeComp.inputs && (
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[var(--color-overlay2)] block">
                      INPUTS
                    </span>
                    <span className="text-[var(--color-text)] mt-0.5 block">
                      {activeComp.inputs}
                    </span>
                  </div>
                )}
                {activeComp.outputs && (
                  <div className="pt-2 border-t border-[var(--color-overlay0)]/20">
                    <span className="text-[10px] uppercase tracking-wider text-[var(--color-overlay2)] block">
                      OUTPUTS
                    </span>
                    <span className="text-[var(--color-green)] mt-0.5 block">
                      {activeComp.outputs}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Failure Mode / Resilience */}
            {activeComp.failureMode && (
              <div className="p-3.5 rounded-xl bg-[var(--color-surface0)]/60 border border-[var(--color-yellow)]/30 space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-yellow)] font-semibold">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Fault Isolation</span>
                </div>
                <p className="font-sans text-xs text-[var(--color-subtext2)] leading-relaxed">
                  {activeComp.failureMode}
                </p>
              </div>
            )}
          </div>

          {/* Connected Wire Flows */}
          {displayedFlows.length > 0 && (
            <div className="pt-4 border-t border-[var(--color-overlay0)]/25 space-y-2">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-overlay2)]">
                <Cpu className="w-3 h-3 text-[var(--color-green)]" />
                <span>Connected Pipeline Hops</span>
              </div>
              <div className="space-y-1.5">
                {displayedFlows.map((flow) => (
                  <div
                    key={flow.step}
                    className="px-3 py-2 rounded-lg bg-[var(--color-surface1)]/40 border border-[var(--color-overlay0)]/25 font-mono text-[11px] flex items-center justify-between gap-2"
                  >
                    <span className="text-[var(--color-text)] truncate">
                      {flow.from} → {flow.to}
                    </span>
                    <span className="text-[var(--color-green)] text-[10px] shrink-0">
                      STAGE {String(flow.step).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
