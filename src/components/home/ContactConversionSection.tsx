import React from "react";
import Link from "next/link";
import { InquiryForm } from "../InquiryForm";
import { RevealBlock } from "../MotionPrimitives";
import type { SiteSettings } from "@/lib/types";

interface ContactConversionSectionProps {
  settings: SiteSettings;
}

export function ContactConversionSection({ settings }: ContactConversionSectionProps) {
  const hasRealAddress =
    Boolean(settings.officeAddress) &&
    !settings.officeAddress.includes("PLACEHOLDER");

  return (
    <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-8">
        <RevealBlock className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <p className="text-xs font-medium text-[#046A49]">
              Start a Project
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.2vw,3.35rem)] font-medium leading-[1.06] text-[#111715]">
              The future starts with a conversation.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5852]">
              Have an ambitious idea? Let&apos;s scope the technical architecture, timeline, and
              delivery milestones together.
            </p>
          </div>

          {/* Grounded Scoping Steps Filling Vertical Balance Purposefully */}
          <ol className="divide-y divide-[#D3DDD8] border-y border-[#D3DDD8] text-sm">
            {[
              {
                step: "01",
                title: "Technical brief review",
                detail: "Engineers evaluate workflow goals, constraints, and data integrations.",
              },
              {
                step: "02",
                title: "Architecture & scope session",
                detail: "We outline stack choices, realistic milestones, and delivery cadence.",
              },
              {
                step: "03",
                title: "Dedicated squad kickoff",
                detail: "Direct weekly collaboration with the engineers building your system.",
              },
            ].map((item) => (
              <li key={item.step} className="flex items-baseline gap-3.5 py-4">
                <span className="tabular-nums font-mono text-xs font-semibold text-[#046A49]">
                  {item.step}
                </span>
                <div>
                  <p className="font-display text-sm font-medium text-[#111715]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#4A5852]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Clean Hairline Contact Details */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <p className="text-xs font-medium text-[#4A5852]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#111715] underline decoration-[#C5D0CB] underline-offset-4 transition-colors hover:text-[#046A49] hover:decoration-[#046A49]"
                >
                  {settings.email}
                </a>
              </div>
              <div>
                <p className="text-xs font-medium text-[#4A5852]">
                  Engineering Studio
                </p>
                <p className="mt-1 text-sm font-medium text-[#111715]">
                  {settings.location}
                </p>
                {hasRealAddress && (
                  <p className="mt-0.5 text-xs text-[#4A5852]">
                    {settings.officeAddress}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center text-xs font-semibold text-[#046A49] underline decoration-[#D3DDD8] underline-offset-4 hover:decoration-[#046A49]"
              >
                Open Dedicated Contact Page
              </Link>
            </div>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.08} className="lg:col-span-7">
          <InquiryForm variant="light" />
        </RevealBlock>
      </div>
    </section>
  );
}
