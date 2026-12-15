"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PillarIcon } from "../EnterpriseIcons";
import { RevealBlock } from "../MotionPrimitives";

interface ProcessNode {
  id: string;
  number: string;
  label: string;
  deliverable: string;
  description: string;
  points: string;
  cx: number;
  cy: number;
  dotX: number;
  dotY: number;
  dashed?: boolean;
}

const PROCESS_NODES: ProcessNode[] = [
  {
    id: "discovery",
    number: "01",
    label: "Discovery & Strategy",
    deliverable: "Scope brief and operational bottleneck map",
    description:
      "We align with founders and technical stakeholders to map workflows, constraints, integration points, and commercial priorities before writing code.",
    points: "16,12 166,12 192,72 42,72",
    cx: 104,
    cy: 42,
    dotX: 179,
    dotY: 42,
  },
  {
    id: "architecture",
    number: "02",
    label: "Research & Architecture",
    deliverable: "System topology, schema, and AI eval plan",
    description:
      "Our architects select the right models, retrieval patterns, service boundaries, and cloud topology to balance speed, cost, and maintainability.",
    points: "166,12 326,12 352,72 192,72",
    cx: 259,
    cy: 42,
    dotX: 192,
    dotY: 12,
  },
  {
    id: "design",
    number: "03",
    label: "UI/UX Design",
    deliverable: "Interactive prototypes and token systems",
    description:
      "We design calm, structured interfaces covering desktop, tablet, mobile, loading, empty, and error states prior to implementation.",
    points: "192,72 352,72 378,132 218,132",
    cx: 285,
    cy: 102,
    dotX: 272,
    dotY: 72,
  },
  {
    id: "development",
    number: "04",
    label: "Development & AI",
    deliverable: "Production code, APIs, and guarded AI flows",
    description:
      "Engineers build frontend, backend, mobile, and LLM orchestration in parallel weekly sprints with continuous staging previews.",
    points: "218,132 378,132 404,192 244,192",
    cx: 311,
    cy: 162,
    dotX: 298,
    dotY: 132,
  },
  {
    id: "qa",
    number: "05",
    label: "Testing & Quality Assurance",
    deliverable: "Automated checks, accessibility & AI evals",
    description:
      "Every flow undergoes automated functional testing, keyboard and responsive verification, and groundedness checks for AI outputs.",
    points: "244,192 616,192 590,252 270,252",
    cx: 430,
    cy: 222,
    dotX: 430,
    dotY: 192,
  },
  {
    id: "deployment",
    number: "06",
    label: "Deployment & Support",
    deliverable: "Zero-downtime CI/CD & live telemetry",
    description:
      "We launch to production cloud infrastructure with monitoring, error alerts, and ongoing engineering support as usage scales.",
    points: "482,132 642,132 616,192 456,192",
    cx: 549,
    cy: 162,
    dotX: 549,
    dotY: 132,
    dashed: true,
  },
];

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const active = PROCESS_NODES[activeIndex] ?? PROCESS_NODES[1];

  const prev = () => setActiveIndex((i) => (i === 0 ? PROCESS_NODES.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i + 1) % PROCESS_NODES.length);

  return (
    <section className="border-b border-[#1F2E27] bg-[#050C09] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching ZeBeyond Concept Phase V-Model Section */}
        <RevealBlock>
          <div className="text-center">
            <p className="text-xs font-medium text-[#10E8A3]">
              Delivery Lifecycle
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-[clamp(1.9rem,3.8vw,3rem)] font-normal leading-[1.12] text-[#F4F6F5]">
              From vision to reality across six{" "}
              <span className="text-[#10E8A3]">engineered stages</span>
            </h2>
          </div>
        </RevealBlock>

        {/* Centered Floating Detail Card Connected to Active V-Model Stage */}
        <RevealBlock delay={0.08}>
          <div className="mx-auto mt-10 max-w-md rounded-xl border border-[#2B4036] bg-[#0B1410]/95 p-5 shadow-[inset_0_1px_0_rgba(244,246,245,0.06)] sm:p-6">
          <div className="flex items-start justify-between gap-3 sm:items-center">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1F2E27] bg-[#050C09]">
                <PillarIcon code={active.number} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#10E8A3]">
                  {active.number} / {active.label}
                </p>
                <p className="text-xs leading-snug text-[#9BA8A2]">{active.deliverable}</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                aria-label="Previous delivery stage"
                onClick={prev}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] bg-[#050C09] text-[#F4F6F5] hover:border-[#10E8A3]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next delivery stage"
                onClick={next}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] bg-[#050C09] text-[#F4F6F5] hover:border-[#10E8A3]"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#C5D0CB]" aria-live="polite">
            {active.description}
          </p>
        </div>

        {/* Symmetrical V-Model SVG Diagram Below Floating Card (tablet/desktop only for crisp text legibility) */}
        <div className="mt-2 hidden sm:block">
          <svg
            viewBox="0 0 860 270"
            className="mx-auto h-auto w-full max-w-4xl"
            role="group"
            aria-label="Interactive six-stage V-model software delivery lifecycle"
          >
            <defs>
              <linearGradient id="processActiveMint" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(16, 232, 163, 0.28)" />
                <stop offset="100%" stopColor="rgba(11, 59, 40, 0.14)" />
              </linearGradient>
            </defs>

            {/* Subtle horizontal datum rules */}
            <g stroke="rgba(155, 168, 162, 0.08)" strokeWidth="1">
              <line x1="16" y1="72" x2="844" y2="72" />
              <line x1="42" y1="132" x2="818" y2="132" />
              <line x1="120" y1="192" x2="740" y2="192" />
            </g>

            {/* Connector line from bottom-center of floating card down to active V-model dot */}
            <polyline
              points={`430,0 430,8 ${active.dotX},${active.dotY}`}
              fill="none"
              stroke="rgba(16, 232, 163, 0.45)"
              strokeWidth="1.2"
            />

            {/* Right ascending ghost verification cells completing the V symmetry */}
            <polygon
              points="508,72 668,72 642,132 482,132"
              fill="rgba(11, 20, 16, 0.35)"
              stroke="rgba(155, 168, 162, 0.22)"
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />
            <text
              x="575"
              y="106"
              textAnchor="middle"
              fill="#9BA8A2"
              fontSize="11.5"
              fontFamily="var(--font-brand-display), sans-serif"
            >
              Staging &amp; Evals
            </text>

            <polygon
              points="534,12 694,12 668,72 508,72"
              fill="rgba(11, 20, 16, 0.35)"
              stroke="rgba(155, 168, 162, 0.22)"
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />
            <text
              x="601"
              y="46"
              textAnchor="middle"
              fill="#9BA8A2"
              fontSize="11.5"
              fontFamily="var(--font-brand-display), sans-serif"
            >
              Release &amp; Monitor
            </text>

            <polygon
              points="694,12 844,12 818,72 668,72"
              fill="rgba(11, 20, 16, 0.28)"
              stroke="rgba(155, 168, 162, 0.18)"
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />
            <text
              x="756"
              y="46"
              textAnchor="middle"
              fill="#9BA8A2"
              fontSize="11.5"
              fontFamily="var(--font-brand-display), sans-serif"
            >
              Ongoing Iteration
            </text>

            {/* Interactive Stage Polygons */}
            {PROCESS_NODES.map((node, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${node.number} ${node.label}`}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#10E8A3]"
                >
                  <polygon
                    points={node.points}
                    fill={isSelected ? "url(#processActiveMint)" : "rgba(11, 20, 16, 0.65)"}
                    stroke={isSelected ? "#10E8A3" : "rgba(155, 168, 162, 0.32)"}
                    strokeWidth={isSelected ? "1.6" : "1.1"}
                    strokeDasharray={node.dashed && !isSelected ? "3 3" : undefined}
                  />
                  <text
                    x={node.cx}
                    y={node.cy + 4}
                    textAnchor="middle"
                    fill={isSelected ? "#F4F6F5" : "#C5D0CB"}
                    fontSize="12"
                    fontWeight={isSelected ? "600" : "400"}
                    fontFamily="var(--font-brand-display), sans-serif"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}

            {/* Mint glowing connection dot on active polygon edge */}
            <circle cx={active.dotX} cy={active.dotY} r="4" fill="#10E8A3" />
          </svg>
        </div>

        {/* Accessible Stage Pill Strip for Mobile & Quick Jumping */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-4 sm:flex sm:flex-wrap sm:justify-center" role="tablist" aria-label="Process stages">
          {PROCESS_NODES.map((node, idx) => (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
              className={`flex min-h-[58px] flex-col items-start justify-between rounded-lg border px-3 py-2.5 text-left text-xs font-medium leading-snug transition-colors sm:min-h-[44px] sm:flex-row sm:items-center sm:gap-1 sm:px-3.5 sm:py-2 ${
                idx === activeIndex
                  ? "border-[#10E8A3] bg-[#0B2219] text-[#F4F6F5]"
                  : "border-[#1F2E27] bg-[#0B1410] text-[#9BA8A2] hover:border-[#10E8A3]/45 hover:text-[#F4F6F5]"
              }`}
            >
              <span className="font-mono text-[10px] text-[#10E8A3] sm:text-xs sm:text-inherit">
                {node.number}
                <span className="hidden sm:inline"> /</span>
              </span>
              <span>{node.label}</span>
            </button>
          ))}
        </div>
        </RevealBlock>
      </div>
    </section>
  );
}
