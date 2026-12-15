"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PillarIcon } from "../EnterpriseIcons";
import { RevealBlock } from "../MotionPrimitives";

const PILLAR_GROUPS = [
  {
    id: "engineering",
    label: "Architecture & AI",
    cards: [
      {
        code: "01",
        title: "AI-first systems",
        detail:
          "Retrieval, model evaluation, and tool execution built into core system architecture rather than bolted on later.",
      },
      {
        code: "02",
        title: "Scalable foundations",
        detail:
          "Clean module boundaries, indexed relational schemas, and asynchronous queues built to grow without rewrites.",
      },
      {
        code: "03",
        title: "Security by design",
        detail:
          "Role-scoped access controls, input validation, and permission-filtered AI retrieval designed from commit one.",
      },
      {
        code: "04",
        title: "Business outcomes",
        detail:
          "Every engineering milestone maps directly to operational bottlenecks removed and manual workflows automated.",
      },
    ],
  },
  {
    id: "delivery",
    label: "Delivery & Partnership",
    cards: [
      {
        code: "05",
        title: "Transparent cadence",
        detail:
          "Direct access to the engineers designing and shipping your code, paired with weekly demos and visible issue tracking.",
      },
      {
        code: "06",
        title: "Agile iterations",
        detail:
          "Short iterative release cycles put working software in your hands early so roadmap choices stay grounded.",
      },
      {
        code: "07",
        title: "Long-term partner",
        detail:
          "Continued post-launch support across feature evolution, AI monitoring, cloud tuning, and architecture scaling.",
      },
      {
        code: "08",
        title: "Quality verified",
        detail:
          "Typed contracts, automated functional checks, accessibility reviews, and staging tests before every release.",
      },
    ],
  },
];

export function WhySpaceonSection() {
  const [groupIndex, setGroupIndex] = useState(0);
  const currentGroup = PILLAR_GROUPS[groupIndex] ?? PILLAR_GROUPS[0];

  return (
    <section className="border-b border-[#1F2E27] bg-[#0B1410] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unified 2-Column + 2x2 Dark Hairline Bento Container */}
        <RevealBlock>
          <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#1F2E27] bg-[#050C09] lg:grid-cols-12">
          {/* Left Thesis Cell */}
          <div className="lg:col-span-5 flex flex-col justify-between border-b border-[#1F2E27] p-7 sm:p-10 lg:border-b-0 lg:border-r">
            <div>
              <p className="text-xs font-medium text-[#10E8A3]">
                Why Choose SpaceOn
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.85rem)] font-normal leading-[1.08] text-[#F4F6F5]">
                More than developers. Your technology partners.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9BA8A2] sm:text-base">
                SpaceOn Technology helps startups and enterprises ship dependable software and
                production AI systems without template shortcuts or hidden technical debt.
              </p>

              {/* Toggle between Architecture & Delivery pillars */}
              <div className="mt-6 grid w-full grid-cols-2 gap-1 rounded-lg border border-[#1F2E27] bg-[#050C09] p-1 sm:inline-flex sm:w-auto sm:gap-0" role="tablist" aria-label="SpaceOn differentiator groups">
                {PILLAR_GROUPS.map((grp, idx) => (
                  <button
                    key={grp.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === groupIndex}
                    onClick={() => setGroupIndex(idx)}
                    className={`min-h-[44px] rounded-md px-3 py-2 text-center text-xs font-medium leading-snug transition-colors sm:px-3.5 ${
                      idx === groupIndex
                        ? "bg-[#111916] text-[#10E8A3]"
                        : "text-[#9BA8A2] hover:text-[#F4F6F5]"
                    }`}
                  >
                    {grp.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/contact#inquiry-form"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-6 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right 2x2 Hairline-Separated Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2" role="tabpanel">
            {currentGroup.cards.map((card, index) => (
              <div
                key={card.code}
                className={`group flex flex-col justify-between p-7 transition-colors duration-200 hover:bg-[#0B1410] sm:p-8 ${
                  index % 2 === 0 ? "sm:border-r border-[#1F2E27]" : ""
                } ${index < 2 ? "border-b border-[#1F2E27]" : ""} ${
                  index === 2 ? "border-b sm:border-b-0 border-[#1F2E27]" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <PillarIcon code={card.code} className="h-7 w-7 transition-transform duration-200 group-hover:scale-105" />
                  <span className="font-mono text-xs text-[#9BA8A2] transition-colors group-hover:text-[#10E8A3]">{card.code}</span>
                </div>

                <div className="mt-10">
                  <h3 className="font-display text-2xl font-normal tracking-tight text-[#F4F6F5]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9BA8A2] sm:text-sm">
                    {card.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
