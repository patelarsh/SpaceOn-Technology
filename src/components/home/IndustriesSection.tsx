"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { IndustryItem } from "@/lib/types";
import { IndustryIcon, IsometricSectorArt } from "../EnterpriseIcons";
import { RevealBlock } from "../MotionPrimitives";

interface IndustriesSectionProps {
  industries: IndustryItem[];
}

export function IndustriesSection({ industries }: IndustriesSectionProps) {
  const [selectedSlug, setSelectedSlug] = useState(industries[0]?.slug ?? "");
  const prefersReduced = useReducedMotion() ?? false;
  const active = industries.find((i) => i.slug === selectedSlug) ?? industries[0];

  if (!active) return null;

  const tierRows = [
    {
      indexLabel: "01",
      title: "Operational Challenges",
      accentLabel: false,
      items: active.operationalChallenges,
    },
    {
      indexLabel: "02",
      title: "Software Systems Engineered",
      accentLabel: false,
      items: active.solutionsBuilt,
    },
    {
      indexLabel: "03",
      title: "Applied AI Workflows",
      accentLabel: true,
      items: active.aiUseCases,
    },
  ];

  return (
    <section className="border-b border-[#1F2E27] bg-[#050C09] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col gap-5 border-b border-[#1F2E27] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#10E8A3]">
                Domain Engineering
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] text-[#F4F6F5]">
                Industries we serve.
              </h2>
              <p className="mt-2.5 text-sm text-[#9BA8A2]">
                Domain-specific software platforms and permission-scoped AI across eight core sectors.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex min-h-[44px] items-center self-start rounded-lg border border-[#1F2E27] bg-[#0B1410] px-5 py-2.5 text-sm font-medium text-[#F4F6F5] transition-colors hover:border-[#2B4036] hover:bg-[#111916]"
            >
              Compare all 8 sectors
            </Link>
          </div>
        </RevealBlock>

        {/* Unified Two-Part Architectural Sector Plate (Zero Sidebar Chrome / Zero Left-Stripe Slop) */}
        <RevealBlock delay={0.08}>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#1F2E27] bg-[#1F2E27]">
            {/* Top 2x4 Architectural Sector Index */}
            <div
              role="tablist"
              aria-label="Industries served by SpaceOn"
              className="grid grid-cols-2 gap-px border-b border-[#1F2E27] bg-[#1F2E27] sm:grid-cols-4"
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
                    className={`flex min-h-[68px] flex-col justify-between gap-2.5 p-3.5 text-left transition-colors duration-200 sm:p-4 lg:p-5 ${
                      isSelected
                        ? "bg-[#F4F6F5] text-[#111715]"
                        : "bg-[#0B1410] text-[#C5D0CB] hover:bg-[#111916] hover:text-[#F4F6F5]"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <IndustryIcon
                        slug={industry.slug}
                        variant={isSelected ? "light" : "dark"}
                        className="h-4 w-4 shrink-0"
                      />
                      <span
                        className={`tabular-nums font-mono text-[11px] font-medium ${
                          isSelected ? "text-[#046A49]" : "text-[#9BA8A2]"
                        }`}
                      >
                        {industry.sectorCode}
                      </span>
                    </div>
                    <span className="font-display text-xs font-medium leading-snug sm:text-sm">
                      {industry.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom 5/7 Asymmetric Dossier Stage */}
            <motion.div
              key={active.slug}
              role="tabpanel"
              initial={prefersReduced ? false : { opacity: 0.72 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-px bg-[#1F2E27] lg:grid-cols-12"
            >
              {/* Left 5 Cols: Sector Architectural Specimen & Focal Action */}
              <div className="flex flex-col justify-between bg-[#0B1410] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start">
                    <div className="flex w-full shrink-0 items-center justify-center rounded-xl border border-[#1F2E27] bg-[#050C09] px-6 py-7 sm:w-52 lg:w-full lg:py-9">
                      <IsometricSectorArt slug={active.slug} className="h-24 w-40 sm:h-28 sm:w-44" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="tabular-nums font-mono text-xs text-[#9BA8A2]">
                        {active.sectorCode} · SpaceOn Sector Practice
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-medium leading-tight text-[#F4F6F5] sm:text-[1.85rem]">
                        {active.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#C5D0CB]">
                        {active.summary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-2">
                  <Link
                    href={`/industries/${active.slug}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6] sm:w-auto"
                  >
                    Explore {active.name}
                  </Link>
                </div>
              </div>

              {/* Right 7 Cols: 3-Tier Problem -> Systems -> Applied AI Progression */}
              <div className="flex flex-col divide-y divide-[#1F2E27] bg-[#050C09] lg:col-span-7">
                {tierRows.map((tier) => (
                  <div
                    key={tier.indexLabel}
                    className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-12 sm:gap-6 sm:p-7"
                  >
                    <div className="sm:col-span-4">
                      <span className="tabular-nums font-mono text-[11px] text-[#9BA8A2]">
                        {tier.indexLabel}
                      </span>
                      <p
                        className={`mt-1 font-display text-sm font-medium ${
                          tier.accentLabel ? "text-[#10E8A3]" : "text-[#F4F6F5]"
                        }`}
                      >
                        {tier.title}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-sm leading-relaxed text-[#C5D0CB] sm:col-span-8">
                      {tier.items.map((item, idx) => (
                        <li key={item} className="flex items-baseline gap-3">
                          <span className="tabular-nums font-mono text-[11px] text-[#9BA8A2]">
                            0{idx + 1}
                          </span>
                          <span className="text-[#F4F6F5]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
