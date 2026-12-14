"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { IndustryItem } from "@/lib/types";
import { IndustryIcon, IsometricSectorArt } from "../EnterpriseIcons";
import { RevealBlock } from "../MotionPrimitives";

interface IndustriesSectionProps {
  industries: IndustryItem[];
}

export function IndustriesSection({ industries }: IndustriesSectionProps) {
  const [selectedSlug, setSelectedSlug] = useState(industries[0]?.slug ?? "");
  const active = industries.find((i) => i.slug === selectedSlug) ?? industries[0];

  if (!active) return null;

  return (
    <section className="border-b border-[#1F2E27] bg-[#050C09] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium text-[#10E8A3]">
                Domain Engineering
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] text-[#F4F6F5]">
                Industries we serve.
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex min-h-[44px] items-center self-start rounded-lg border border-[#1F2E27] bg-[#0B1410] px-5 py-2.5 text-sm font-medium text-[#F4F6F5] transition-colors hover:border-[#10E8A3]"
            >
              Compare all 8 sectors
            </Link>
          </div>
        </RevealBlock>

        {/* Unified Architectural Sector Workbench (Zero Nested Sub-Cards) */}
        <RevealBlock delay={0.08}>
          <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-xl border border-[#1F2E27] bg-[#0B1410] lg:grid-cols-12">
          {/* Left 4 Cols: Hairline Sector Rail */}
          <div
            role="tablist"
            aria-label="Industries served by SpaceOn"
            className="lg:col-span-4 grid grid-cols-1 divide-y divide-[#1F2E27] border-b border-[#1F2E27] sm:grid-cols-2 lg:grid-cols-1 lg:border-b-0 lg:border-r"
          >
            {industries.map((industry) => {
              const isSelected = industry.slug === active.slug;
              return (
                <button
                  key={industry.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSlug(industry.slug)}
                  className={`flex min-h-[56px] items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors ${
                    isSelected
                      ? "bg-[#111916] text-[#F4F6F5] shadow-[inset_3px_0_0_#10E8A3]"
                      : "bg-transparent text-[#9BA8A2] hover:bg-[#0D1713] hover:text-[#F4F6F5]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <IndustryIcon slug={industry.slug} className="h-4 w-4 shrink-0" />
                    <span className="font-display text-sm font-medium sm:text-base">
                      {industry.name}
                    </span>
                  </span>
                  <span className="tabular-nums font-mono text-[11px] text-[#10E8A3]">
                    {industry.sectorCode}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 8 Cols: Active Sector Technical Dossier */}
          <div role="tabpanel" className="lg:col-span-8 flex flex-col justify-between bg-[#050C09]">
            {/* Top Specimen Plate */}
            <div className="flex flex-col gap-6 border-b border-[#1F2E27] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="max-w-xl">
                <div className="flex items-center gap-2.5">
                  <span className="tabular-nums font-mono text-xs font-medium text-[#10E8A3]">
                    Sector {active.sectorCode}
                  </span>
                  <span className="text-xs text-[#9BA8A2]">· SpaceOn Practice</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#F4F6F5] sm:text-3xl">
                  {active.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C5D0CB]">
                  {active.summary}
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-center rounded-xl border border-[#1F2E27] bg-[#0B1410] px-5 py-3 transition-colors duration-200 hover:border-[#10E8A3]/45">
                <IsometricSectorArt slug={active.slug} className="h-16 w-28" />
              </div>
            </div>

            {/* Middle Clean Hairline-Divided 2 Columns (No Inner Cards) */}
            <div className="grid grid-cols-1 divide-y divide-[#1F2E27] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium text-[#9BA8A2]">
                  Software Systems
                </p>
                <ul className="mt-4 space-y-3 text-sm text-[#F4F6F5]">
                  {active.solutionsBuilt.map((item, idx) => (
                    <li key={item} className="flex items-baseline gap-2.5">
                      <span className="tabular-nums font-mono text-xs text-[#9BA8A2]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium text-[#10E8A3]">
                  Applied AI Use Cases
                </p>
                <ul className="mt-4 space-y-3 text-sm text-[#F4F6F5]">
                  {active.aiUseCases.map((item, idx) => (
                    <li key={item} className="flex items-baseline gap-2.5">
                      <span className="tabular-nums font-mono text-xs text-[#10E8A3]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2E27] bg-[#0B1410] px-6 py-4 sm:px-8">
              <p className="text-xs text-[#9BA8A2]">
                Inspect delivery architectures for {active.name}
              </p>
              <Link
                href={`/industries/${active.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
              >
                <span>Open {active.name} Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
