"use client";

import { DomoComparison as DomoComparisonType } from "@/types";

interface DomoComparisonProps {
  comparison: DomoComparisonType;
}

export default function DomoComparison({ comparison }: DomoComparisonProps) {
  return (
    <div className="relative rounded-2xl overflow-hidden animate-fade-in-up">
      {/* Orange glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-amber-500/3" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[80px]" />

      <div className="relative glass-strong rounded-2xl overflow-hidden border border-orange-500/10">
        {/* Header */}
        <div className="px-6 py-4 border-b border-orange-500/10 bg-gradient-to-r from-orange-500/5 to-transparent">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center text-2xl shadow-lg shadow-orange-500/10">
              {comparison.tileIcon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">
                  DOMO Magic ETL
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/15 font-medium">
                  NO CODE
                </span>
              </div>
              <p className="text-xs text-orange-300/60 mt-0.5">
                {comparison.tileName}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Description */}
          <p className="text-sm text-gray-400 leading-relaxed">
            {comparison.description}
          </p>

          {/* ETL Flow Diagram */}
          <div className="rounded-2xl bg-[#0a0a1a]/50 border border-white/5 p-6">
            <div className="flex items-center gap-2 mb-5">
              <svg
                className="w-4 h-4 text-orange-400/60"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-widest">
                Magic ETL Flow
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {comparison.flowTiles.map((tile, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="group relative px-4 py-3 rounded-xl text-white text-xs font-semibold text-center min-w-[110px] whitespace-pre-line transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 cursor-default"
                    style={{
                      background: `linear-gradient(135deg, ${tile.color}dd, ${tile.color}99)`,
                      boxShadow: `0 4px 20px ${tile.color}30, 0 0 40px ${tile.color}10`,
                    }}
                  >
                    {/* Shine effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/10 to-transparent" />
                    <span className="relative">{tile.label}</span>
                  </div>

                  {i < comparison.flowTiles.length - 1 && (
                    <div className="flex items-center flow-arrow">
                      <div className="w-6 h-px bg-gradient-to-r from-gray-600 to-gray-700" />
                      <svg
                        width="10"
                        height="12"
                        viewBox="0 0 10 12"
                        className="text-gray-600 -ml-px"
                      >
                        <path
                          d="M1 1 L8 6 L1 11"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-orange-400/60"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-widest">
                Steps
              </span>
            </div>
            <div className="space-y-2">
              {comparison.steps.map((step, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.02] transition-colors group"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-orange-500/10 text-orange-400 text-[11px] font-bold flex items-center justify-center mt-0.5 group-hover:bg-orange-500/20 transition-colors">
                    {i + 1}
                  </span>
                  <span className="text-sm text-gray-400 leading-relaxed">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Advantage card */}
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/8 to-amber-500/5" />
            <div className="relative p-5 border border-orange-500/10 rounded-2xl">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-lg bg-orange-500/15 flex items-center justify-center">
                  <svg
                    className="w-3.5 h-3.5 text-orange-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                </div>
                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                  DOMOの強み
                </span>
              </div>
              <p className="text-sm text-orange-200/70 leading-relaxed">
                {comparison.advantage}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
