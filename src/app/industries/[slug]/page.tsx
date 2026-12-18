import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { IndustryIcon } from "@/components/EnterpriseIcons";
import { InquiryForm } from "@/components/InquiryForm";
import { RevealBlock } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cms = await readCMSData();
  const industry = cms.industries.find((i) => i.slug === slug);
  if (!industry) return { title: "Industry Not Found" };
  return {
    title: `${industry.name} AI & Software Solutions`,
    description: industry.summary,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await readCMSData();
  const industry = cms.industries.find((i) => i.slug === slug);

  if (!industry) {
    notFound();
  }

  const related = cms.industries.filter((i) => i.slug !== industry.slug).slice(0, 4);

  return (
    <>
      <PageHeader
        eyebrow={`Sector ${industry.sectorCode}`}
        title={`${industry.name} Engineering Solutions`}
        description={industry.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
      />

      {/* Band 1: Soft Alabaster 3-column hairline monograph (zero border-l-2 stripes) */}
      <section className="scroll-mt-24 border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="grid grid-cols-1 divide-y divide-[#E6ECE9] overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)] md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="p-6 sm:p-8">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-xs font-semibold tabular-nums text-[#046A49]">
                  01
                </span>
                <p className="text-xs font-medium text-[#4A5852]">Operational Bottlenecks</p>
              </div>
              <h2 className="mt-2 font-display text-xl font-medium tracking-[-0.02em] text-[#111715]">
                Common Sector Challenges
              </h2>
              <ul className="mt-5 divide-y divide-[#E6ECE9] text-sm text-[#4A5852]">
                {industry.operationalChallenges.map((item) => (
                  <li key={item} className="py-3 leading-relaxed first:pt-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-xs font-semibold tabular-nums text-[#046A49]">
                  02
                </span>
                <p className="text-xs font-medium text-[#046A49]">Custom Platforms</p>
              </div>
              <h2 className="mt-2 font-display text-xl font-medium tracking-[-0.02em] text-[#111715]">
                Software Systems We Build
              </h2>
              <ul className="mt-5 divide-y divide-[#E6ECE9] text-sm text-[#111715]">
                {industry.solutionsBuilt.map((item) => (
                  <li key={item} className="py-3 leading-relaxed first:pt-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-xs font-semibold tabular-nums text-[#046A49]">
                  03
                </span>
                <p className="text-xs font-medium text-[#046A49]">Applied AI</p>
              </div>
              <h2 className="mt-2 font-display text-xl font-medium tracking-[-0.02em] text-[#111715]">
                AI &amp; Automation Workflows
              </h2>
              <ul className="mt-5 divide-y divide-[#E6ECE9] text-sm text-[#111715]">
                {industry.aiUseCases.map((item) => (
                  <li key={item} className="py-3 leading-relaxed first:pt-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Band 2: Obsidian scoping section */}
      <section className="scroll-mt-24 border-b border-[#1F2E27] bg-[#050C09] py-16 text-[#F4F6F5] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#10E8A3]">Sector Discovery</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.024em] text-[#F4F6F5]">
              Plan a {industry.name} System
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9BA8A2] sm:text-base">
              Share your workflows, compliance requirements, and integration targets. We will prepare
              a focused architecture and delivery estimate.
            </p>

            <div className="mt-10">
              <p className="text-xs font-medium text-[#9BA8A2]">Other Industries</p>
              <div className="mt-3 divide-y divide-[#1F2E27] border-y border-[#1F2E27]">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/industries/${item.slug}`}
                    className="group flex min-h-[44px] items-center justify-between gap-4 py-3.5 transition-colors hover:bg-[#0B1410]/70 sm:px-2"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1F2E27] bg-[#0B1410]">
                        <IndustryIcon slug={item.slug} className="h-4 w-4" />
                      </span>
                      <span className="font-display text-sm font-medium text-[#F4F6F5] transition-colors group-hover:text-[#10E8A3]">
                        {item.name}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-[#F4F6F5] underline decoration-[#2B4036] underline-offset-4 transition-colors group-hover:text-[#10E8A3] group-hover:decoration-[#10E8A3]">
                      Explore
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
