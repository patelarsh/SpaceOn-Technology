import React from "react";
import type { Metadata } from "next";
import { readCMSData } from "@/lib/cms";
import { getStudioContactInfo } from "@/lib/contact-utils";
import { PageHeader } from "@/components/PageHeader";
import { InquiryForm } from "@/components/InquiryForm";
import { RevealBlock } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project or technical consultation with SpaceOn Technology in Ahmedabad, India.",
};

const DISCOVERY_STEPS = [
  {
    step: "01",
    text: "Your brief and attachments are stored securely in our engineering inquiry queue.",
  },
  {
    step: "02",
    text: "An engineering lead reviews your functional goals, constraints, and integrations.",
  },
  {
    step: "03",
    text: "We schedule a discovery session to align on architecture, milestones, and scope.",
  },
];

export default async function ContactPage() {
  const cms = await readCMSData();
  const contact = getStudioContactInfo(cms.settings);

  return (
    <>
      <PageHeader
        eyebrow="Project Discovery"
        title="The Future Starts With a Conversation."
        description="Have an ambitious idea? Share your technical goals, timeline, and budget range to start a focused engineering conversation."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      {/* Soft Alabaster contrast section framing the dark Obsidian InquiryForm */}
      <section className="scroll-mt-24 border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-10 lg:px-8">
          <RevealBlock className="space-y-6 lg:col-span-5">
            <div className="divide-y divide-[#E6ECE9] overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)]">
              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium text-[#046A49]">Headquarters</p>
                <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#111715]">
                  {contact.companyName}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                  {contact.officeAddress}
                </p>
              </div>

              <dl className="divide-y divide-[#E6ECE9] text-sm">
                <div className="px-6 py-4 sm:px-8">
                  <dt className="text-xs font-medium text-[#4A5852]">Direct Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex min-h-[44px] items-center font-medium text-[#111715] underline decoration-[#C5D0CB] underline-offset-4 transition-colors hover:text-[#046A49] hover:decoration-[#046A49]"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>

                {contact.hasRealPhone && (
                  <div className="px-6 py-4 sm:px-8">
                    <dt className="text-xs font-medium text-[#4A5852]">Phone</dt>
                    <dd className="mt-1 font-medium tabular-nums text-[#111715]">
                      {contact.phone}
                    </dd>
                  </div>
                )}

                <div className="px-6 py-4 sm:px-8">
                  <dt className="text-xs font-medium text-[#4A5852]">Region</dt>
                  <dd className="mt-1 font-medium text-[#111715]">
                    {contact.location} · Serving Global Teams
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(17,23,21,0.04)] sm:p-8">
              <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#111715]">
                What Happens After Submission
              </h3>
              <ol className="mt-4 divide-y divide-[#E6ECE9] text-sm">
                {DISCOVERY_STEPS.map((item) => (
                  <li key={item.step} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
                    <span className="mt-0.5 shrink-0 font-display text-xs font-semibold tabular-nums text-[#046A49]">
                      {item.step}
                    </span>
                    <span className="leading-relaxed text-[#4A5852]">{item.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </RevealBlock>

          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
