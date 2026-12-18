"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectItem } from "@/lib/types";
import { RevealBlock } from "../MotionPrimitives";

interface FeaturedWorkSectionProps {
  projects: ProjectItem[];
}

interface CardPresentation {
  displayName: string;
  tagline: string;
  logoSrc: string;
  logoAlt: string;
  highlights: [
    { value: string; caption: string },
    { value: string; caption: string },
  ];
}

const CARD_PRESENTATION: Record<string, CardPresentation> = {
  "proj-origintra-exim": {
    displayName: "Origintra Exim",
    tagline: "Spices exporter website, CRM, ERP & social media",
    logoSrc: "/images/clients/origintra-exim-white.png",
    logoAlt: "Origintra Exim logo",
    highlights: [
      { value: "Web + CRM", caption: "Client pipeline, contacts & export deals" },
      { value: "Export ERP", caption: "Invoice creation & export documentation" },
    ],
  },
  "proj-ashish-vidhyalay": {
    displayName: "Ashish Vidhyalay",
    tagline: "School web app & three-panel management system",
    logoSrc: "/images/clients/ashish-vidhyalay.png",
    logoAlt: "Ashish Vidhyalay logo",
    highlights: [
      { value: "3 Panels", caption: "Admin, Teacher & Student coursework tools" },
      { value: "Web + App", caption: "Unified school portal for all information" },
    ],
  },
  "proj-ijtema-india": {
    displayName: "Ijtema India",
    tagline: "All India gathering information portal (ijtema.in)",
    logoSrc: "/images/clients/ijtema-india.png",
    logoAlt: "Ijtema India logo",
    highlights: [
      { value: "4 Languages", caption: "Verified updates in EN, HI, GU & UR" },
      { value: "All India", caption: "IST Final Dua timings, maps & khidmat" },
    ],
  },
};

export function FeaturedWorkSection({ projects }: FeaturedWorkSectionProps) {
  const clientProjects = projects.filter((p) => !p.isDemonstration).slice(0, 3);
  const displayProjects =
    clientProjects.length === 3 ? clientProjects : projects.slice(0, 3);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = displayProjects.length;

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || slideCount === 0) return;
      const bounded = ((index % slideCount) + slideCount) % slideCount;
      const targetCard = track.children.item(bounded) as HTMLElement | null;
      if (targetCard) {
        track.scrollTo({
          left: targetCard.offsetLeft - track.offsetLeft,
          behavior: "smooth",
        });
      }
      setActiveSlide(bounded);
    },
    [slideCount]
  );

  useEffect(() => {
    if (slideCount <= 1 || isPaused) return;
    if (typeof window === "undefined") return;

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let timerId: number | undefined;
    const scheduleNext = () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
        timerId = undefined;
      }
      if (!mobileQuery.matches || reducedMotionQuery.matches) return;
      timerId = window.setTimeout(() => {
        scrollToSlide(activeSlide + 1);
      }, 3500);
    };

    scheduleNext();
    mobileQuery.addEventListener("change", scheduleNext);
    reducedMotionQuery.addEventListener("change", scheduleNext);

    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
      mobileQuery.removeEventListener("change", scheduleNext);
      reducedMotionQuery.removeEventListener("change", scheduleNext);
    };
  }, [activeSlide, isPaused, scrollToSlide, slideCount]);

  if (slideCount === 0) return null;

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;
    const scrollLeft = track.scrollLeft;
    let closestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const dist = Math.abs((el.offsetLeft - track.offsetLeft) - scrollLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });
    setActiveSlide(closestIndex);
  };

  return (
    <section className="border-b border-[#1F2E27] bg-[#050C09] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <RevealBlock>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#10E8A3]">
                Selected Case Studies
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.15rem)] font-medium leading-[1.08] text-[#F4F6F5]">
                Ideas engineered into impact.
              </h2>
              <p className="mt-2.5 text-sm text-[#9BA8A2]">
                Production platforms, custom CRM/ERP workflows, and public portals delivered by SpaceOn Technology.
              </p>
            </div>

            <Link
              href="/work"
              className="inline-flex min-h-[44px] items-center self-start text-sm font-medium text-[#F4F6F5] underline decoration-[#2B4036] underline-offset-4 transition-colors hover:text-[#10E8A3] hover:decoration-[#10E8A3]"
            >
              All case studies
            </Link>
          </div>
        </RevealBlock>

        {/* Mobile Swipe Carousel (< md) + 3-Column Visual Case Study Grid (md+) */}
        <RevealBlock delay={0.08}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            onTouchCancel={() => setIsPaused(false)}
          >
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured client case studies"
              className="relative mt-10 flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3"
            >
            {displayProjects.map((project, idx) => {
              const meta = CARD_PRESENTATION[project.id];
              const isEmeraldAccent = idx === 1;
              const isThirdOnTablet = idx === 2 ? "md:col-span-2 lg:col-span-1" : "";

              const displayName = meta?.displayName ?? project.title;
              const tagline = meta?.tagline ?? project.summary;
              const highlights = meta?.highlights ?? [
                {
                  value: project.techStack[0] ?? "Custom Build",
                  caption: project.challenge,
                },
                {
                  value: project.techStack[1] ?? "Production",
                  caption: project.technicalSolution,
                },
              ];
              const fallbackByType: Record<ProjectItem["mockupType"], string> = {
                pipeline: "/images/case-freight.jpg",
                telemetry: "/images/case-knowledge.jpg",
                commerce: "/images/case-saas.jpg",
                logistics: "/images/case-field.jpg",
              };
              const posterSrc =
                project.imageSrc || fallbackByType[project.mockupType] || "/images/case-freight.jpg";

              return (
                <Link
                  key={project.id}
                  href={`/work/${project.slug}`}
                  className={`group flex w-full shrink-0 snap-center snap-always flex-col justify-between overflow-hidden rounded-[22px] border transition-all duration-300 md:h-full md:w-auto md:shrink md:hover:-translate-y-1 ${isThirdOnTablet} ${
                    isEmeraldAccent
                      ? "border-[#10E8A3]/40 bg-gradient-to-b from-[#046B49] via-[#034C34] to-[#032A1E] text-[#F4F6F5] shadow-[0_14px_34px_rgba(4,106,73,0.22)] hover:border-[#10E8A3]/80"
                      : "border-[#1F2E27] bg-gradient-to-b from-[#0E1813] via-[#08100C] to-[#050C09] text-[#F4F6F5] hover:border-[#10E8A3]/55"
                  }`}
                >
                  {/* Top Text + Real Client Logo + 2-Column Vertical-Divider Highlights */}
                  <div className="flex flex-1 flex-col justify-between px-6 pt-6 pb-5 sm:px-7 sm:pt-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-[#F4F6F5]">
                          {displayName}
                        </h3>
                        <p
                          className={`mt-1.5 text-sm leading-snug ${
                            isEmeraldAccent ? "text-[#D7EFE4]" : "text-[#C5D0CB]"
                          }`}
                        >
                          {tagline}
                        </p>
                      </div>

                      {meta?.logoSrc && (
                        <span className="flex h-11 w-20 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#F4F6F5] px-2 py-1.5 shadow-sm">
                          <Image
                            src={meta.logoSrc}
                            alt={meta.logoAlt}
                            width={140}
                            height={52}
                            unoptimized
                            className="h-full w-full object-contain"
                          />
                        </span>
                      )}
                    </div>

                    {/* 2-Column Split Highlight Row with Vertical Hairline Divider */}
                    <div
                      className={`mt-8 grid grid-cols-2 divide-x ${
                        isEmeraldAccent ? "divide-white/25" : "divide-white/15"
                      }`}
                    >
                      <div className="pr-3 sm:pr-4">
                        <p className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-[#F4F6F5] sm:text-xl xl:text-[1.45rem]">
                          {highlights[0].value}
                        </p>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed sm:text-[13px] ${
                            isEmeraldAccent ? "text-[#E1F3EB]" : "text-[#C5D0CB]"
                          }`}
                        >
                          {highlights[0].caption}
                        </p>
                      </div>

                      <div className="pl-3 sm:pl-5">
                        <p className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-[#F4F6F5] sm:text-xl xl:text-[1.45rem]">
                          {highlights[1].value}
                        </p>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed sm:text-[13px] ${
                            isEmeraldAccent ? "text-[#E1F3EB]" : "text-[#C5D0CB]"
                          }`}
                        >
                          {highlights[1].caption}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Stacked Translucent Card Deck Peeking Behind Bottom HD Poster */}
                  <div className="mt-2 px-3 sm:px-3.5">
                    <div
                      aria-hidden="true"
                      className={`mx-auto h-2.5 w-[82%] rounded-t-xl ${
                        isEmeraldAccent ? "bg-white/15" : "bg-white/[0.08]"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className={`mx-auto h-2.5 w-[91%] rounded-t-xl ${
                        isEmeraldAccent ? "bg-white/25" : "bg-white/[0.13]"
                      }`}
                    />
                    <div className="relative aspect-video w-full overflow-hidden rounded-t-[16px] border border-b-0 border-white/15 bg-[#050C09] shadow-[0_-8px_24px_rgba(0,0,0,0.35)]">
                      <Image
                        src={posterSrc}
                        alt={`${displayName} website and system preview`}
                        width={1920}
                        height={1080}
                        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Mobile Carousel Controls (dots + prev/next buttons) */}
          <div className="mt-5 flex items-center justify-between gap-4 md:hidden">
            <div className="flex items-center gap-1" role="tablist" aria-label="Select case study slide">
              {displayProjects.map((project, idx) => {
                const label = CARD_PRESENTATION[project.id]?.displayName ?? project.title;
                const isActive = activeSlide === idx;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${label}`}
                    onClick={() => scrollToSlide(idx)}
                    className="inline-flex min-h-[44px] min-w-[28px] items-center justify-center px-1"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        isActive ? "w-7 bg-[#10E8A3]" : "w-2 bg-[#2B4036]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <span className="mr-1 font-display text-xs font-medium tabular-nums text-[#9BA8A2]">
                {String(activeSlide + 1).padStart(2, "0")} /{" "}
                {String(displayProjects.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Previous case study"
                onClick={() => scrollToSlide(activeSlide - 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#1F2E27] bg-[#0B1410] text-[#F4F6F5] transition-colors hover:border-[#10E8A3] hover:text-[#10E8A3]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next case study"
                onClick={() => scrollToSlide(activeSlide + 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#1F2E27] bg-[#0B1410] text-[#F4F6F5] transition-colors hover:border-[#10E8A3] hover:text-[#10E8A3]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
