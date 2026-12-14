"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { AISolutionItem } from "@/lib/types";
import { RevealBlock } from "../MotionPrimitives";

interface AISolutionsSectionProps {
  solutions: AISolutionItem[];
}

const CURVE_COORDINATES = [
  { x: 110, y: 215 },
  { x: 265, y: 190 },
  { x: 420, y: 152 },
  { x: 575, y: 112 },
  { x: 730, y: 80 },
  { x: 885, y: 64 },
];

export function AISolutionsSection({ solutions }: AISolutionsSectionProps) {
  const [selectedId, setSelectedId] = useState(solutions[0]?.id ?? "");
  const active = solutions.find((item) => item.id === selectedId) ?? solutions[0];

  if (!active) return null;

  const pipelineNodes = [
    { step: "01", label: "Business Data", detail: active.pipelineInput },
    { step: "02", label: "AI Intelligence", detail: active.pipelineProcess },
    { step: "03", label: "Automation", detail: active.guardrails[0] ?? "Policy-checked execution" },
    { step: "04", label: "Business Outcomes", detail: active.pipelineOutcome },
  ];

  return (
    <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unified Hairline-Divided Frame */}
        <RevealBlock>
          <div className="overflow-hidden rounded-xl border border-[#D3DDD8] bg-[#E6ECE9]">
          {/* Top Row: Left Thesis + Right 2x2 Architectural Fact Matrix */}
          <div className="grid grid-cols-1 border-b border-[#D3DDD8] lg:grid-cols-12">
            <div className="lg:col-span-6 flex flex-col justify-between p-7 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#D3DDD8]">
              <div>
                <span className="text-xs font-medium text-[#046A49]">
                  Applied AI Architecture
                </span>
                <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#111715]">
                  Intelligence <span className="text-[#046A49]">beyond automation.</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#4A5852] sm:text-base">
                  Build smarter businesses with AI systems that understand, learn, automate, and
                  deliver verifiable results with strict permission filtering and audit logging.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/ai-solutions"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-6 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
                >
                  <span>Inspect AI Solutions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2">
              {[
                {
                  heading: "ISO 9001:2015",
                  caption: "Quality Management Certified company",
                },
                {
                  heading: "6 AI Pipelines",
                  caption: "Agents, Document Intel, RAG & Multimodal",
                },
                {
                  heading: "ACL Guardrails",
                  caption: "Role-filtered retrieval before synthesis",
                },
                {
                  heading: "Ahmedabad HQ",
                  caption: "Dedicated engineering team for global clients",
                },
              ].map((cell, index) => (
                <div
                  key={cell.heading}
                  className={`flex flex-col justify-between bg-[#E6ECE9] p-7 transition-colors duration-200 hover:bg-[#DFE7E3] sm:p-8 ${
                    index % 2 === 0 ? "sm:border-r border-[#D3DDD8]" : ""
                  } ${index < 2 ? "border-b border-[#D3DDD8]" : ""} ${
                    index === 2 ? "border-b sm:border-b-0 border-[#D3DDD8]" : ""
                  }`}
                >
                  <p className="font-display text-2xl font-medium tracking-tight text-[#111715] sm:text-3xl">
                    {cell.heading}
                  </p>
                  <p className="mt-6 text-xs font-medium text-[#4A5852]">{cell.caption}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Middle Row: S-Curve Chart + Active AI Hardware Preview */}
          <div className="grid grid-cols-1 bg-[#E6ECE9] lg:grid-cols-12">
            <div className="lg:col-span-8 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#D3DDD8]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#4A5852]">
                  System Capability vs. Automation Maturity
                </p>
                <span className="hidden text-xs text-[#046A49] sm:inline">
                  Select a node to inspect pipeline
                </span>
              </div>

              <div className="relative mt-4 hidden sm:block">
                <svg
                  viewBox="0 0 980 265"
                  className="h-auto w-full"
                  role="img"
                  aria-label="AI workflow maturity curve across six capabilities"
                >
                  <defs>
                    <linearGradient id="curveArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#046A49" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#046A49" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Coordinate Reference Grid */}
                  <g stroke="#D3DDD8" strokeWidth="1" strokeDasharray="4 4">
                    <line x1="65" y1="64" x2="940" y2="64" />
                    <line x1="65" y1="120" x2="940" y2="120" />
                    <line x1="65" y1="176" x2="940" y2="176" />
                  </g>

                  <line x1="65" y1="30" x2="65" y2="235" stroke="#B7C6BF" strokeWidth="1.5" />
                  <line x1="65" y1="235" x2="940" y2="235" stroke="#B7C6BF" strokeWidth="1.5" />

                  <path
                    d="M 85 220 C 260 218, 390 155, 575 112 C 720 78, 825 66, 915 62 L 915 235 L 85 235 Z"
                    fill="url(#curveArea)"
                  />

                  <path
                    d="M 85 220 C 260 218, 390 155, 575 112 C 720 78, 825 66, 915 62"
                    fill="none"
                    stroke="#046A49"
                    strokeWidth="2.5"
                  />

                  <text x="18" y="45" fill="#4A5852" fontSize="11" fontFamily="monospace">
                    HIGH
                  </text>
                  <text x="18" y="228" fill="#4A5852" fontSize="11" fontFamily="monospace">
                    LOW
                  </text>
                  <text x="72" y="255" fill="#4A5852" fontSize="11" fontFamily="monospace">
                    DATA FOUNDATION
                  </text>
                  <text x="760" y="255" fill="#4A5852" fontSize="11" fontFamily="monospace">
                    AUTONOMOUS WORKFLOWS
                  </text>

                  {solutions.slice(0, 6).map((sol, idx) => {
                    const pt = CURVE_COORDINATES[idx] ?? { x: 110 + idx * 140, y: 150 };
                    const isSelected = sol.id === active.id;
                    return (
                      <g
                        key={sol.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${sol.title}`}
                        onClick={() => setSelectedId(sol.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedId(sol.id);
                          }
                        }}
                        className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#046A49]"
                      >
                        <circle cx={pt.x} cy={pt.y} r={34} fill="transparent" />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 10 : 7}
                          fill={isSelected ? "#10E8A3" : "#111715"}
                          stroke={isSelected ? "#111715" : "#FFFFFF"}
                          strokeWidth="2"
                        />
                        <text
                          x={pt.x}
                          y={pt.y - 16}
                          textAnchor="middle"
                          fill={isSelected ? "#046A49" : "#4A5852"}
                          fontSize="11"
                          fontWeight={isSelected ? "700" : "500"}
                        >
                          {sol.category.split(" ")[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="AI capability pipelines">
                {solutions.map((item) => {
                  const isSelected = item.id === active.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedId(item.id)}
                      className={`min-h-[44px] rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                        isSelected
                          ? "border-[#046A49] bg-[#111715] text-[#F4F6F5]"
                          : "border-[#D3DDD8] bg-[#F4F6F5] text-[#4A5852] hover:border-[#046A49]/45 hover:text-[#111715]"
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between bg-[#050C09] text-[#F4F6F5]">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#1F2E27]">
                <Image
                  src="/images/ai-architecture-core.jpg"
                  alt="Enterprise AI compute blades and optical fiber interconnects"
                  width={1344}
                  height={756}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6">
                <p className="text-xs font-medium text-[#10E8A3]">
                  {active.category}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F4F6F5]">
                  {active.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9BA8A2]">{active.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {active.supportedModels.map((model) => (
                    <span
                      key={model}
                      className="rounded border border-[#1F2E27] bg-[#0B1410] px-2 py-0.5 font-mono text-[11px] text-[#9BA8A2]"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Pipeline Strip */}
          <div className="grid grid-cols-1 border-t border-[#D3DDD8] bg-[#F4F6F5] md:grid-cols-2 lg:grid-cols-4">
            {pipelineNodes.map((node, idx) => (
              <div
                key={node.step}
                className={`p-5 transition-colors duration-200 hover:bg-[#E6ECE9]/55 ${
                  idx < 3 ? "border-b lg:border-b-0 lg:border-r border-[#D3DDD8]" : ""
                }`}
              >
                <span className="font-mono text-xs font-semibold text-[#046A49]">
                  {node.step} / {node.label}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5852]">{node.detail}</p>
              </div>
            ))}
          </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
