"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { IndustryItem } from "@/lib/types";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { IndustryIcon, IsometricSectorArt } from "../EnterpriseIcons";
import { RevealBlock } from "../MotionPrimitives";

interface IndustriesSectionProps {
  industries: IndustryItem[];
}

export function IndustriesSection({ industries }: IndustriesSectionProps) {
  const [selectedSlug, setSelectedSlug] = useState(industries[0]?.slug ?? "");
  const panelRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    0,
    industries.findIndex((i) => i.slug === selectedSlug)
  );
  const active = industries[activeIndex] ?? industries[0];

  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel || prefersReducedMotion()) return;
      gsap.fromTo(
        panel,
        { opacity: 0.72, y: 6 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform,opacity" }
      );
    },
    { scope: panelRef, dependencies: [active?.slug] }
  );

  if (!active) return null;

  const paddedCount = String(industries.length).padStart(2, "0");
  const paddedCurrent = String(activeIndex + 1).padStart(2, "0");

  return (
    <section className="scroll-mt-24 border-b border-[#1F2E27] bg-[#050C09] py-14 text-[#F4F6F5] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#10E8A3]">Domain Engineering</p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.028em] text-[#F4F6F5]">
                Industries we serve.
              </h2>
              <p className="mt-2.5 text-sm text-[#9BA8A2] sm:text-base">
                Domain-specific software platforms and permission-scoped AI engineered across
                eight core sectors.
              </p>
            </div>

            <Link
              href="/industries"
              className="inline-flex min-h-[44px] items-center self-start text-sm font-medium text-[#F4F6F5] underline decoration-[#2B4036] underline-offset-4 transition-colors hover:text-[#10E8A3] hover:decoration-[#10E8A3]"
            >
              Compare all 8 sectors
            </Link>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.05}>
          {/* Compact 8-Sector Architectural Index Selector */}
          <div
            role="tablist"
            aria-label="Industries served by SpaceOn"
            className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5"
          >
            {industries.map((industry, index) => {
              const isSelected = industry.slug === active.slug;
              const orderLabel = String(index + 1).padStart(2, "0");
              return (
                <button
                  key={industry.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSlug(industry.slug)}
                  className={`group flex min-h-[48px] items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors duration-200 sm:px-3.5 ${
                    isSelected
                      ? "border-[#F4F6F5] bg-[#F4F6F5] text-[#111715]"
                      : "border-[#1F2E27] bg-[#0B1410] text-[#9BA8A2] hover:border-[#2B4036] hover:bg-[#111916] hover:text-[#F4F6F5]"
                  }`}
                >
                  <IndustryIcon
                    slug={industry.slug}
                    variant={isSelected ? "light" : "dark"}
                    className="h-4 w-4 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span
                        className={`font-mono text-[11px] font-medium tabular-nums ${
                          isSelected ? "text-[#046A49]" : "text-[#9BA8A2]"
                        }`}
                      >
                        {orderLabel}
                      </span>
                      <span
                        className={`font-display text-xs font-medium leading-snug sm:text-[13px] ${
                          isSelected
                            ? "text-[#111715]"
                            : "text-[#C5D0CB] group-hover:text-[#F4F6F5]"
                        }`}
                      >
                        {industry.name}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dual-Surface Architectural Monograph Panel (Obsidian Visual Stage + Crisp White Spec Canvas) */}
          <div
            ref={panelRef}
            role="tabpanel"
            aria-label={`${active.name} domain breakdown`}
            className="mt-5 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#1F2E27] bg-[#0B1410] lg:grid-cols-12"
          >
            {/* Left 5 Cols: Seamless Obsidian Visual Stage & Primary CTA */}
            <div className="relative flex flex-col justify-between bg-gradient-to-b from-[#0E1713] to-[#080F0C] p-6 sm:p-8 lg:col-span-5 lg:p-9">
              <div>
                <div className="flex items-center gap-2.5">
                  <IndustryIcon slug={active.slug} variant="dark" className="h-4 w-4 shrink-0" />
                  <span className="font-mono text-xs font-medium tabular-nums text-[#10E8A3]">
                    Sector {paddedCurrent} / {paddedCount}
                  </span>
                </div>

                {/* Seamless Floating Isometric Artwork (zero black box patch) */}
                <div className="relative my-6 flex items-center justify-center py-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(16,232,163,0.10),transparent_68%)]"
                  />
                  <IsometricSectorArt
                    slug={active.slug}
                    className="relative z-10 h-28 w-44 sm:h-32 sm:w-52"
                  />
                </div>

                <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.022em] text-[#F4F6F5] sm:text-[1.85rem]">
                  {active.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C5D0CB] sm:text-[15px]">
                  {active.summary}
                </p>
              </div>

              <div className="mt-7 pt-2">
                <Link
                  href={`/industries/${active.slug}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6] sm:w-auto"
                >
                  <span>Explore {active.name}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right 7 Cols: Uniform Crisp White Editorial Specification Rows */}
            <div className="flex flex-col justify-between divide-y divide-[#E6ECE9] bg-white text-[#111715] lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-12 sm:gap-6 sm:p-8">
                <div className="sm:col-span-4">
                  <span className="font-mono text-xs font-medium tabular-nums text-[#046A49]">
                    01
                  </span>
                  <h4 className="mt-1 font-display text-sm font-medium text-[#111715]">
                    Operational friction
                  </h4>
                </div>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#4A5852] sm:col-span-8">
                  {active.operationalChallenges.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5D0CB]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-12 sm:gap-6 sm:p-8">
                <div className="sm:col-span-4">
                  <span className="font-mono text-xs font-medium tabular-nums text-[#046A49]">
                    02
                  </span>
                  <h4 className="mt-1 font-display text-sm font-medium text-[#111715]">
                    Systems we build
                  </h4>
                </div>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#111715] sm:col-span-8">
                  {active.solutionsBuilt.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#046A49]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-12 sm:gap-6 sm:p-8">
                <div className="sm:col-span-4">
                  <span className="font-mono text-xs font-medium tabular-nums text-[#046A49]">
                    03
                  </span>
                  <h4 className="mt-1 font-display text-sm font-medium text-[#111715]">
                    Applied AI in production
                  </h4>
                </div>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#111715] sm:col-span-8">
                  {active.aiUseCases.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#046A49]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
