import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { SiteSettings, TestimonialItem } from "@/lib/types";
import { RevealBlock } from "../MotionPrimitives";

interface AboutAndTrustSectionProps {
  settings: SiteSettings;
  testimonials: TestimonialItem[];
}

export function AboutAndTrustSection({
  settings,
  testimonials,
}: AboutAndTrustSectionProps) {
  const verifiedTestimonials = testimonials.filter((t) => t.verified);

  return (
    <section className="border-b border-[#1F2E27] bg-[#050C09] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Lead Row (Asymmetric 7 / 5) */}
        <RevealBlock>
          <div className="grid grid-cols-1 gap-6 border-b border-[#1F2E27] pb-10 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#10E8A3]">
                About {settings.companyName}
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.1rem,4.2vw,3.35rem)] font-medium leading-[1.06] text-[#F4F6F5]">
                Built for what&apos;s next.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#C5D0CB] sm:text-base">
                Headquartered in <span className="font-medium text-[#F4F6F5]">{settings.location}</span>,{" "}
                {settings.companyName} (ISO 9001:2015 Certified) partners with startups, scaling
                businesses, and enterprise teams to design and engineer software systems where
                applied AI and dependable architecture work together.
              </p>
            </div>
          </div>
        </RevealBlock>

        {/* Main 7 / 5 Asymmetric Studio Spread */}
        <RevealBlock delay={0.08}>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            {/* Left 7 Cols: Clean Edge-to-Edge Studio Frame */}
            <div className="group relative overflow-hidden rounded-2xl border border-[#1F2E27] bg-[#0B1410] lg:col-span-7">
              <div className="relative aspect-[16/10] h-full w-full overflow-hidden">
                <Image
                  src="/images/studio-engineering.jpg"
                  alt="SpaceOn Technology architects collaborating over system architecture diagrams in a modern studio"
                  width={1344}
                  height={756}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Right 5 Cols: Hairline-Divided Principles & Direct Actions */}
            <div className="flex flex-col justify-between divide-y divide-[#1F2E27] overflow-hidden rounded-2xl border border-[#1F2E27] bg-[#0B1410] lg:col-span-5">
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-base font-medium text-[#F4F6F5]">
                  Our Mission
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C5D0CB]">
                  Build practical, maintainable software and AI workflows that solve real
                  operational bottlenecks without unnecessary complexity.
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="font-display text-base font-medium text-[#F4F6F5]">
                  Engineering Philosophy
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C5D0CB]">
                  Clear data models, measurable AI evaluation, accessible user interfaces, and direct
                  collaboration between builders and stakeholders.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 bg-[#09120E] p-6 sm:p-7">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
                >
                  Read Our Company Story
                </Link>
                <Link
                  href="/careers"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#F4F6F5] underline decoration-[#2B4036] underline-offset-4 transition-colors hover:text-[#10E8A3] hover:decoration-[#10E8A3]"
                >
                  Explore Open Roles
                </Link>
              </div>
            </div>
          </div>
        </RevealBlock>

        {/* Conditional Testimonials Block: Strictly hidden when no verified testimonials exist (R-18, R-38) */}
        {verifiedTestimonials.length > 0 && (
          <RevealBlock delay={0.08}>
            <div className="mt-16 border-t border-[#1F2E27] pt-14">
              <p className="text-xs font-medium text-[#10E8A3]">
                Verified Client Perspectives
              </p>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {verifiedTestimonials.map((item) => (
                  <blockquote
                    key={item.id}
                    className="flex flex-col justify-between rounded-xl border border-[#1F2E27] bg-[#0B1410] p-6 transition-colors duration-300 hover:border-[#2B4036]"
                  >
                    <p className="text-sm leading-relaxed text-[#F4F6F5]">&ldquo;{item.quote}&rdquo;</p>
                    <footer className="mt-5 border-t border-[#1F2E27] pt-4">
                      <p className="font-display text-sm font-semibold text-[#F4F6F5]">
                        {item.authorName}
                      </p>
                      <p className="text-xs text-[#C5D0CB]">
                        {item.authorRole}, {item.companyName}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </RevealBlock>
        )}
      </div>
    </section>
  );
}
