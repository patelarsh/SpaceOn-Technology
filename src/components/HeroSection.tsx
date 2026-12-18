import React from "react";
import Link from "next/link";
import type { IndustryItem } from "@/lib/types";
import { HeroMotionRoot, MagneticLink } from "./MotionPrimitives";
import { IsometricSectorArt } from "./EnterpriseIcons";
import { HeroIsometricStack } from "./HeroIsometricStack";
import { FlipWords } from "@/components/ui/flip-words";
import { Spotlight } from "@/components/ui/spotlight-new";

interface HeroSectionProps {
  eyebrow: string;
  headline: string;
  description: string;
  industries: IndustryItem[];
}

export function HeroSection({
  headline,
  description,
  industries,
}: HeroSectionProps) {
  const renderHeadline = () => {
    if (headline === "Engineering Intelligence. Building the Future.") {
      return (
        <>
          Engineering
          <br />
          <span className="relative inline-block">
            <FlipWords
              words={["intelligence.", "automation.", "platforms.", "systems."]}
              className="px-0 text-[#10E8A3] dark:text-[#10E8A3]"
            />
          </span>
          <br />
          Building the future.
        </>
      );
    }
    return headline;
  };

  return (
    <HeroMotionRoot className="relative flex flex-col justify-between overflow-hidden border-b border-[#1F2E27] bg-[#050C09] pt-[88px] pb-6 sm:pt-24 sm:pb-8 lg:min-h-[100dvh]">
      {/* Aceternity Spotlight New background tuned to SpaceOn emerald */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Spotlight
          gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(161, 87%, 49%, .11) 0, hsla(161, 82%, 44%, .035) 50%, hsla(161, 87%, 35%, 0) 80%)"
          gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(161, 87%, 49%, .075) 0, hsla(161, 82%, 44%, .025) 80%, transparent 100%)"
          gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(161, 87%, 49%, .05) 0, hsla(161, 75%, 38%, .018) 80%, transparent 100%)"
        />
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-6 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Main Hero Split */}
        <div className="my-auto grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Clean Editorial Headline, Plain Copy & Restrained CTAs */}
          <div className="lg:col-span-6">
            <h1
              data-hero-reveal
              className="font-display text-[clamp(2.05rem,8.4vw,4.35rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[#F4F6F5] sm:leading-[1.04]"
            >
              {renderHeadline()}
            </h1>

            <p
              data-hero-reveal
              className="mt-3.5 max-w-[540px] text-sm leading-relaxed text-[#C5D0CB] sm:mt-5 sm:text-base"
            >
              {description}
            </p>

            <div
              data-hero-reveal
              className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-row sm:items-center sm:gap-3"
            >
              <MagneticLink
                href="/contact#inquiry-form"
                variant="primary"
                className="whitespace-nowrap px-3 py-2.5 text-[13px] sm:px-6 sm:py-3 sm:text-sm"
              >
                Start Your Project
              </MagneticLink>
              <MagneticLink
                href="/work"
                variant="secondary"
                className="whitespace-nowrap px-3 py-2.5 text-[13px] sm:px-6 sm:py-3 sm:text-sm"
              >
                Explore Our Work
              </MagneticLink>
            </div>
          </div>

          {/* Right: Interactive 4-Layer Architectural Isometric Stack (hidden on mobile < 640px) */}
          <div data-hero-visual className="hidden sm:block lg:col-span-6">
            <HeroIsometricStack />
          </div>
        </div>

        {/* Joined 6-Column Horizontal Sector Dock with Clean Gap-px Hairlines */}
        <div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#1F2E27] bg-[#1F2E27] sm:grid-cols-3 lg:grid-cols-6">
            {industries.slice(0, 6).map((industry) => (
              <Link
                key={industry.id}
                href={`/industries/${industry.slug}`}
                data-hero-sector
                className="group flex min-h-[88px] flex-col items-center justify-between bg-[#08120E] px-3 py-3 text-center transition-all duration-200 hover:bg-[#111916] hover:shadow-[inset_0_2px_0_#10E8A3] sm:min-h-[118px] sm:px-4 sm:py-4 lg:min-h-[128px]"
              >
                <div className="flex flex-1 items-center justify-center py-0.5 sm:py-1">
                  <IsometricSectorArt
                    slug={industry.slug}
                    className="h-9 w-16 transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-24"
                  />
                </div>
                <span className="mt-1.5 block text-center text-[11px] font-medium leading-snug text-[#F4F6F5] group-hover:text-[#10E8A3] sm:mt-2 sm:text-xs">
                  {industry.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </HeroMotionRoot>
  );
}
