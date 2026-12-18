import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { IndustryIcon } from "@/components/EnterpriseIcons";
import { RevealBlock } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Software and AI engineering across Healthcare, FinTech, E-commerce, Education, Logistics, Manufacturing, Real Estate, and Startups.",
};

export default async function IndustriesPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="Sector Solutions"
        title="Industries We Serve."
        description="Domain-aware software platforms and AI automation engineered around real operational workflows across eight core sectors."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />

      <section className="scroll-mt-24 border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {cms.industries.map((industry) => (
            <RevealBlock
              key={industry.id}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(17,23,21,0.04)] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#050C09]">
                    <IndustryIcon slug={industry.slug} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-xs font-semibold tabular-nums text-[#046A49]">
                    {industry.sectorCode}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-[#111715]">
                  {industry.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5852]">
                  {industry.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#E6ECE9] pt-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-[#4A5852]">Software Systems</p>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#111715]">
                      {industry.solutionsBuilt.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#046A49]">AI Use Cases</p>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#111715]">
                      {industry.aiUseCases.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E6ECE9] pt-4">
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#111715] transition-colors hover:text-[#046A49]"
                >
                  <span className="underline decoration-[#C5D0CB] underline-offset-4 transition-colors group-hover:decoration-[#046A49]">
                    Explore {industry.name}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#046A49] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>
    </>
  );
}
