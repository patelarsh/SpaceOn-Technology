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
    <section className="border-b border-[#1F2E27] bg-[#0B1410] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-medium text-[#10E8A3]">
                About SpaceOn Technology
              </p>
              <span className="rounded border border-[#1F2E27] bg-[#050C09] px-2.5 py-0.5 text-[11px] font-medium text-[#F4F6F5]">
                ISO 9001:2015 Certified Company
              </span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] text-[#F4F6F5]">
              Built for <span className="text-[#10E8A3]">what&apos;s next.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9BA8A2]">
              Headquartered in <span className="text-[#F4F6F5]">{settings.location}</span>, SpaceOn
              Technology partners with startups, scaling businesses, and enterprise teams to design
              and engineer software systems where applied AI and reliable architecture work together.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#1F2E27] pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-base font-semibold text-[#F4F6F5]">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9BA8A2]">
                  Build practical, maintainable software and AI workflows that solve real
                  operational bottlenecks without unnecessary complexity.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#F4F6F5]">
                  Engineering Philosophy
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9BA8A2]">
                  Clear data models, measurable AI evaluation, accessible user interfaces, and direct
                  collaboration between builders and stakeholders.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
              >
                Read Our Company Story
              </Link>
              <Link
                href="/careers"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#1F2E27] bg-[#050C09] px-5 py-2.5 text-sm font-medium text-[#F4F6F5] transition-colors hover:border-[#10E8A3]"
              >
                Explore Open Roles
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="group overflow-hidden rounded-xl border border-[#1F2E27] bg-[#050C09] transition-colors duration-300 hover:border-[#2B4036]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/studio-engineering.jpg"
                  alt="SpaceOn Technology architects collaborating over system architecture diagrams in a modern studio"
                  width={1344}
                  height={756}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2E27] bg-[#050C09] px-6 py-4">
                <div>
                  <p className="text-xs font-medium text-[#10E8A3]">
                    Engineering Studio
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4F6F5]">
                    {settings.companyName} · {settings.location}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#9BA8A2]">
                  ISO 9001:2015
                </span>
              </figcaption>
            </figure>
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
                    className="flex flex-col justify-between rounded-xl border border-[#1F2E27] bg-[#050C09] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#10E8A3]/45"
                  >
                    <p className="text-sm leading-relaxed text-[#F4F6F5]">&ldquo;{item.quote}&rdquo;</p>
                    <footer className="mt-5 border-t border-[#1F2E27] pt-4">
                      <p className="font-display text-sm font-semibold text-[#F4F6F5]">
                        {item.authorName}
                      </p>
                      <p className="text-xs text-[#9BA8A2]">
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
