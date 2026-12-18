"use client";

import React, { useRef } from "react";
import Link from "next/link";
import type { ServiceItem } from "@/lib/types";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { RevealBlock } from "../MotionPrimitives";
import { ServiceCardVisual } from "./ServiceCardVisual";

interface ServicesShowcaseProps {
  services: ServiceItem[];
}

function getCardSpanClass(index: number): string {
  switch (index) {
    case 0:
      return "md:col-span-2 lg:col-span-7";
    case 1:
      return "lg:col-span-5";
    case 2:
    case 3:
    case 4:
      return "lg:col-span-4";
    case 5:
      return "md:col-span-2 lg:col-span-5";
    case 6:
      return "md:col-span-2 lg:col-span-7";
    default:
      return "lg:col-span-4";
  }
}

/* Alternating 2 theme colors across every row:
 * Row 1 (01 Dark, 02 Light)
 * Row 2 (03 Light, 04 Dark, 05 Light)
 * Row 3 (06 Dark, 07 Light)
 */
function isDarkThemeCard(index: number): boolean {
  return index === 0 || index === 3 || index === 5;
}

export function ServicesShowcase({ services }: ServicesShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-service-card]", sectionRef.current);
      const belowFold = cards.filter(
        (card) => card.getBoundingClientRect().top > window.innerHeight * 0.92
      );
      if (belowFold.length === 0) return;

      gsap.set(belowFold, { y: 24, opacity: 0 });
      ScrollTrigger.batch(belowFold, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        },
      });
    },
    { scope: sectionRef, dependencies: [services.length] }
  );

  if (!services || services.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      id="services"
      className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Section Header */}
        <RevealBlock className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#046A49]">
              Engineering Practices
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.028em] text-[#111715]">
              Technology that moves your business forward.
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center self-start text-sm font-medium text-[#111715] underline decoration-[#C5D0CB] underline-offset-4 transition-colors hover:text-[#046A49] hover:decoration-[#046A49]"
          >
            All 7 practices
          </Link>
        </RevealBlock>

        {/* 7-Card Grid Alternating Strictly Across SpaceOn's 2 Theme Colors */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {services.slice(0, 7).map((service, index) => {
            const spanClass = getCardSpanClass(index);
            const isDark = isDarkThemeCard(index);
            const isWideSplit = index === 0 || index === 6;

            const surfaceClass = isDark
              ? "border-[#1F2E27] bg-gradient-to-b from-[#0E1713] to-[#080F0C] text-[#F4F6F5] transition-all duration-300 hover:-translate-y-1 hover:border-[#10E8A3]/55 hover:shadow-[0_14px_32px_rgba(0,0,0,0.28)]"
              : "border-[#D3DDD8] bg-white text-[#111715] shadow-[0_1px_2px_rgba(17,23,21,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#046A49]/60 hover:shadow-[0_12px_28px_rgba(17,23,21,0.08)]";

            if (isWideSplit) {
              return (
                <div
                  key={service.id}
                  data-service-card
                  className={`${spanClass} flex`}
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className={`group h-full w-full overflow-hidden rounded-2xl border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10E8A3] ${surfaceClass}`}
                  >
                  <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                    <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-8">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`tabular-nums text-xs font-medium ${
                              isDark ? "text-[#10E8A3]" : "text-[#046A49]"
                            }`}
                          >
                            {service.order}
                          </span>
                          <span
                            className={`text-xs ${
                              isDark ? "text-[#9BA8A2]" : "text-[#4A5852]"
                            }`}
                          >
                            {service.engagementFormat}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-medium leading-snug tracking-[-0.02em] sm:mt-4 sm:text-2xl">
                          {service.title}
                        </h3>
                        <p
                          className={`mt-2 text-sm leading-relaxed sm:mt-2.5 ${
                            isDark ? "text-[#C5D0CB]" : "text-[#4A5852]"
                          }`}
                        >
                          {service.summary}
                        </p>

                        <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:mt-5 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className={`flex items-start gap-2 text-xs leading-relaxed ${
                                isDark ? "text-[#E6ECE9]" : "text-[#111715]"
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                                  isDark ? "bg-[#10E8A3]" : "bg-[#046A49]"
                                }`}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={`mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-4 sm:mt-6 ${
                          isDark ? "border-white/[0.08]" : "border-[#D3DDD8]"
                        }`}
                      >
                        <span
                          className={`text-xs ${
                            isDark ? "text-[#9BA8A2]" : "text-[#4A5852]"
                          }`}
                        >
                          {service.technologies.slice(0, 3).join(" · ")}
                        </span>
                        <span
                          className={`shrink-0 text-xs font-medium underline underline-offset-4 transition-all duration-200 group-hover:translate-x-0.5 ${
                            isDark
                              ? "text-[#F4F6F5] decoration-white/25 group-hover:text-[#10E8A3] group-hover:decoration-[#10E8A3]"
                              : "text-[#111715] decoration-[#9BA8A2] group-hover:text-[#046A49] group-hover:decoration-[#046A49]"
                          }`}
                        >
                          Explore practice
                        </span>
                      </div>
                    </div>

                    <div
                      className={`order-first flex min-h-[192px] items-center justify-center overflow-hidden sm:order-last sm:col-span-5 sm:min-h-[232px] ${
                        isDark
                          ? "p-2 sm:p-4"
                          : "mx-5 mt-5 rounded-xl border border-[#1F2E27] bg-[#060B09] sm:m-5"
                      }`}
                    >
                      <ServiceCardVisual slug={service.slug} />
                    </div>
                  </div>
                  </Link>
                </div>
              );
            }

            return (
              <div
                key={service.id}
                data-service-card
                className={`${spanClass} flex`}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className={`group flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10E8A3] ${surfaceClass}`}
                >
                <div>
                  <div
                    className={`h-[168px] overflow-hidden ${
                      isDark
                        ? "w-full"
                        : "mx-6 mt-6 rounded-xl border border-[#1F2E27] bg-[#060B09]"
                    }`}
                  >
                    <ServiceCardVisual slug={service.slug} />
                  </div>

                  <div className={`px-7 pb-4 ${isDark ? "pt-2" : "pt-5"}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`tabular-nums text-xs font-medium ${
                          isDark ? "text-[#10E8A3]" : "text-[#046A49]"
                        }`}
                      >
                        {service.order}
                      </span>
                      <span
                        className={`truncate text-xs ${
                          isDark ? "text-[#9BA8A2]" : "text-[#4A5852]"
                        }`}
                      >
                        {service.technologies.slice(0, 3).join(" · ")}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-medium leading-snug tracking-[-0.02em] sm:text-xl">
                      {service.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isDark ? "text-[#C5D0CB]" : "text-[#4A5852]"
                      }`}
                    >
                      {service.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {service.deliverables.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2 text-xs leading-relaxed ${
                            isDark ? "text-[#E6ECE9]" : "text-[#111715]"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                              isDark ? "bg-[#10E8A3]" : "bg-[#046A49]"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div
                  className={`mx-7 mb-6 flex items-center justify-between border-t pt-4 ${
                    isDark ? "border-white/[0.08]" : "border-[#D3DDD8]"
                  }`}
                >
                  <span
                    className={`text-xs ${
                      isDark ? "text-[#9BA8A2]" : "text-[#4A5852]"
                    }`}
                  >
                    {service.deliverables.length} deliverables
                  </span>
                  <span
                    className={`text-xs font-medium underline underline-offset-4 transition-all duration-200 group-hover:translate-x-0.5 ${
                      isDark
                        ? "text-[#F4F6F5] decoration-white/25 group-hover:text-[#10E8A3] group-hover:decoration-[#10E8A3]"
                        : "text-[#111715] decoration-[#9BA8A2] group-hover:text-[#046A49] group-hover:decoration-[#046A49]"
                    }`}
                  >
                    Explore practice
                  </span>
                </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
