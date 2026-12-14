import React from "react";
import Link from "next/link";
import type { IndustryItem } from "@/lib/types";
import { MagneticLink } from "./MotionPrimitives";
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
    <section className="relative flex flex-col justify-between overflow-hidden border-b border-[#1F2E27] bg-[#050C09] pt-24 pb-6 sm:pt-24 sm:pb-8 lg:min-h-[100dvh]">
      {/* Aceternity Spotlight New background tuned to SpaceOn emerald */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Spotlight
          gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(161, 87%, 49%, .11) 0, hsla(161, 82%, 44%, .035) 50%, hsla(161, 87%, 35%, 0) 80%)"
          gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(161, 87%, 49%, .075) 0, hsla(161, 82%, 44%, .025) 80%, transparent 100%)"
          gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(161, 87%, 49%, .05) 0, hsla(161, 75%, 38%, .018) 80%, transparent 100%)"
        />
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Main Hero Split */}
        <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Clean Editorial Headline, Plain Copy & Restrained CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-[clamp(2.55rem,4.9vw,4.35rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#F4F6F5]">
              {renderHeadline()}
            </h1>

            <p className="mt-5 max-w-[540px] text-sm leading-relaxed text-[#C5D0CB] sm:text-base">
              {description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3">
              <MagneticLink
                href="/contact#inquiry-form"
                variant="primary"
                className="px-6 py-3 text-sm"
              >
                Start Your Project
              </MagneticLink>
              <MagneticLink
                href="/work"
                variant="secondary"
                className="px-6 py-3 text-sm"
              >
                Explore Our Work
              </MagneticLink>
            </div>
          </div>

          {/* Right: Interactive 4-Layer Architectural Isometric Stack */}
          <div className="lg:col-span-6">
            <HeroIsometricStack />
          </div>
        </div>

        {/* Joined 6-Column Horizontal Sector Dock with 1px Hairline Dividers */}
        <div>
          <div className="grid grid-cols-2 divide-x divide-y lg:divide-y-0 divide-[#1F2E27] overflow-hidden rounded-xl border border-[#1F2E27] bg-[#08120E] sm:grid-cols-3 lg:grid-cols-6">
            {industries.slice(0, 6).map((industry) => (
              <Link
                key={industry.id}
                href={`/industries/${industry.slug}`}
                className="group flex min-h-[128px] flex-col items-center justify-between px-4 py-4 text-center transition-all duration-200 hover:bg-[#111916] hover:shadow-[inset_0_2px_0_#10E8A3]"
              >
                <div className="flex flex-1 items-center justify-center py-1">
                  <IsometricSectorArt
                    slug={industry.slug}
                    className="h-14 w-24 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-2 block text-center text-xs font-medium leading-snug text-[#F4F6F5] group-hover:text-[#10E8A3]">
                  {industry.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
