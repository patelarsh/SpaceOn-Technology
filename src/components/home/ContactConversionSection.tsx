import React from "react";
import Link from "next/link";
import { InquiryForm } from "../InquiryForm";
import { RevealBlock } from "../MotionPrimitives";
import type { SiteSettings } from "@/lib/types";

interface ContactConversionSectionProps {
  settings: SiteSettings;
}

export function ContactConversionSection({ settings }: ContactConversionSectionProps) {
  return (
    <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <RevealBlock className="lg:col-span-5 flex flex-col justify-between gap-8">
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

          <div className="divide-y divide-[#D3DDD8] overflow-hidden rounded-xl border border-[#D3DDD8] bg-white">
            <div className="p-5 transition-colors hover:bg-[#F4F6F5]/60 sm:p-6">
              <p className="text-xs font-medium text-[#4A5852]">
                Direct Email
              </p>
              <a
                href={`mailto:${settings.email}`}
                className="mt-1 inline-flex min-h-[44px] items-center text-sm font-medium text-[#111715] hover:text-[#046A49]"
              >
                {settings.email}
              </a>
            </div>
            <div className="p-5 transition-colors hover:bg-[#F4F6F5]/60 sm:p-6">
              <p className="text-xs font-medium text-[#4A5852]">
                Engineering Studio
              </p>
              <p className="mt-1 text-sm font-medium text-[#111715]">{settings.location}</p>
              <p className="mt-0.5 text-xs text-[#4A5852]">{settings.officeAddress}</p>
            </div>
            <div className="bg-[#E6ECE9] px-5 py-3.5 transition-colors hover:bg-[#DFE7E3] sm:px-6">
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
          <InquiryForm />
        </RevealBlock>
      </div>
    </section>
  );
}
