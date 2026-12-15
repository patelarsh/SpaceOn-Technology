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
  const activeIndex = Math.max(
    0,
    industries.findIndex((i) => i.slug === selectedSlug)
  );
  const active = industries[activeIndex] ?? industries[0];

  if (!active) return null;

  const paddedCount = String(industries.length).padStart(2, "0");
  const paddedCurrent = String(activeIndex + 1).padStart(2, "0");

  return (
    <section className="border-b border-[#1F2E27] bg-[#050C09] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#10E8A3]">
                Domain Engineering
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] text-[#F4F6F5]">
                Industries we serve.
              </h2>
              <p className="mt-2.5 text-sm text-[#9BA8A2]">
                Domain-specific software platforms and permission-scoped AI engineered across eight core sectors.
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

        <RevealBlock delay={0.08}>
          {/* Open Typographic 2x4 Sector Index (No Floating Boxes / No Clutter) */}
          <div
            role="tablist"
            aria-label="Industries served by SpaceOn"
            className="mt-10 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-4 sm:gap-x-6"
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
                  className={`group flex min-h-[60px] items-start gap-2.5 border-b-2 py-3 text-left transition-colors duration-200 sm:items-center sm:min-h-[54px] ${
                    isSelected
                      ? "border-[#10E8A3]"
                      : "border-[#1F2E27] hover:border-[#2B4036]"
                  }`}
                >
                  <span
                    className={`tabular-nums text-xs font-medium ${
                      isSelected ? "text-[#10E8A3]" : "text-[#9BA8A2]"
                    }`}
                  >
                    {orderLabel}
                  </span>
                  <span
                    className={`font-display text-xs font-medium leading-snug sm:text-sm ${
                      isSelected
                        ? "text-[#F4F6F5]"
                        : "text-[#9BA8A2] group-hover:text-[#F4F6F5]"
                    }`}
                  >
                    {industry.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Open Asymmetric Editorial Spread (No Bento Mosaic / No Radial Orbs) */}
          <motion.div
            key={active.slug}
            role="tabpanel"
            initial={prefersReduced ? false : { opacity: 0.72 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22 }}
            className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12"
          >
            {/* Left 5 Cols: Matte Architectural Practice Summary */}
            <div className="flex flex-col justify-between rounded-xl border border-[#1F2E27] bg-[#0B1410] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#1F2E27] pb-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2E27] bg-[#050C09]">
                      <IndustryIcon
                        slug={active.slug}
                        variant="dark"
                        className="h-5 w-5"
                      />
                    </span>
                    <span className="tabular-nums text-xs font-medium text-[#9BA8A2]">
                      Sector {paddedCurrent} / {paddedCount}
                    </span>
                  </div>

                  <IsometricSectorArt
                    slug={active.slug}
                    className="h-14 w-24 shrink-0"
                  />
                </div>

                <h3 className="mt-6 font-display text-2xl font-medium leading-tight text-[#F4F6F5] sm:text-[1.85rem]">
                  {active.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C5D0CB]">
                  {active.summary}
                </p>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href={`/industries/${active.slug}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6] sm:w-auto"
                >
                  Explore {active.name}
                </Link>
              </div>
            </div>

            {/* Right 7 Cols: Open Rule-Divided Engineering Breakdown */}
            <div className="flex flex-col justify-between divide-y divide-[#1F2E27] border-y border-[#1F2E27] lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                <h4 className="font-display text-sm font-medium text-[#9BA8A2] sm:col-span-4">
                  Operational friction
                </h4>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#C5D0CB] sm:col-span-8">
                  {active.operationalChallenges.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                <h4 className="font-display text-sm font-medium text-[#F4F6F5] sm:col-span-4">
                  Systems we build
                </h4>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#F4F6F5] sm:col-span-8">
                  {active.solutionsBuilt.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                <h4 className="font-display text-sm font-medium text-[#10E8A3] sm:col-span-4">
                  Applied AI in production
                </h4>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#F4F6F5] sm:col-span-8">
                  {active.aiUseCases.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </RevealBlock>
      </div>
    </section>
  );
}
