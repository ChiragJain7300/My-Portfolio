"use client";

import React, { useState } from "react";
import { DatabaseTable } from "@/types/case-study";
import { Database, KeyRound, Link2, Search } from "lucide-react";

interface DynamicDatabaseERDProps {
  engine: string;
  tables: DatabaseTable[];
}

export function DynamicDatabaseERD({ engine, tables }: DynamicDatabaseERDProps) {
  const [selectedTable, setSelectedTable] = useState(0);

  if (!tables || tables.length === 0) return null;

  const active = tables[selectedTable] ?? tables[0];

  return (
    <div className="rounded-2xl border border-[var(--color-overlay0)]/35 bg-[#161a1d]/90 overflow-hidden space-y-5 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--color-overlay0)]/25">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-green)] font-semibold">
          <Database className="w-3.5 h-3.5" />
          <span>VISUAL ENTITY RELATIONSHIP BLUEPRINT</span>
        </div>
        <span className="font-mono text-[11px] text-[var(--color-overlay2)]">
          {engine}
        </span>
      </div>

      {/* Visual Entity Grid */}
      <div
        className={`grid gap-4 font-mono text-xs ${
          tables.length === 1
            ? "grid-cols-1"
            : tables.length === 2
            ? "grid-cols-1 md:grid-cols-2"
            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {tables.slice(0, 3).map((table, idx) => {
          const isSelected = idx === selectedTable;

          return (
            <button
              key={table.name}
              type="button"
              onClick={() => setSelectedTable(idx)}
              className={`text-left rounded-xl border overflow-hidden flex flex-col justify-between transition-colors cursor-pointer ${
                isSelected
                  ? "border-[#9ef01a]/60 bg-[var(--color-surface0)]"
                  : "border-[var(--color-overlay0)]/30 bg-[#121618] hover:border-[var(--color-green)]/40"
              }`}
            >
              <div>
                <div className="px-3.5 py-2.5 bg-[var(--color-surface1)]/70 border-b border-[var(--color-overlay0)]/25 flex items-center justify-between gap-2">
                  <span className="font-bold text-[var(--color-text)] truncate">
                    {table.name}
                  </span>
                  <span className="text-[10px] uppercase text-[var(--color-green)] shrink-0">
                    {table.type}
                  </span>
                </div>

                <div className="p-3.5 space-y-2 text-[11px]">
                  {table.columns.slice(0, 6).map((col) => (
                    <div
                      key={col.name}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="flex items-center gap-1.5 text-[var(--color-text)] truncate">
                        {col.key === "PK" && (
                          <KeyRound className="w-3 h-3 text-[#9ef01a] shrink-0" />
                        )}
                        {col.key === "FK" && (
                          <Link2 className="w-3 h-3 text-[var(--color-purple)] shrink-0" />
                        )}
                        {col.key === "INDEX" && (
                          <Search className="w-3 h-3 text-[var(--color-blue)] shrink-0" />
                        )}
                        <span className="truncate">{col.name}</span>
                      </span>
                      <span className="text-[10px] text-[var(--color-overlay2)] shrink-0">
                        {col.key ? `${col.key} · ` : ""}
                        {col.type}
                      </span>
                    </div>
                  ))}
                  {table.columns.length > 6 && (
                    <div className="text-[10px] text-[var(--color-overlay1)] pt-1">
                      +{table.columns.length - 6} more fields
                    </div>
                  )}
                </div>
              </div>

              <div className="px-3.5 py-2.5 bg-[var(--color-surface0)]/70 border-t border-[var(--color-overlay0)]/20 text-[10.5px] text-[var(--color-subtext2)] font-sans leading-snug">
                {table.description}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Entity Relationships Strip */}
      {active.relationships && active.relationships.length > 0 && (
        <div className="pt-3 border-t border-[var(--color-overlay0)]/20 flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="text-[var(--color-overlay2)] uppercase text-[10px]">
            RELATIONS ({active.name}):
          </span>
          {active.relationships.map((rel, rIdx) => (
            <span
              key={rIdx}
              className="px-2.5 py-1 rounded-md bg-[var(--color-surface1)]/60 border border-[var(--color-overlay0)]/30 text-[var(--color-green)]"
            >
              {rel}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
