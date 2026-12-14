import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { InquiryForm } from "@/components/InquiryForm";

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

      <section className="border-b border-[#1F2E27] bg-[#0B1410] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9BA8A2]">
              Operational Bottlenecks
            </p>
            <h2 className="mt-2 font-display text-xl font-medium text-[#F4F6F5]">
              Common Sector Challenges
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#9BA8A2]">
              {industry.operationalChallenges.map((item) => (
                <li key={item} className="border-l-2 border-[#2B4036] pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#10E8A3]">
              Custom Platforms
            </p>
            <h2 className="mt-2 font-display text-xl font-medium text-[#F4F6F5]">
              Software Systems We Build
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#F4F6F5]">
              {industry.solutionsBuilt.map((item) => (
                <li key={item} className="border-l-2 border-[#10E8A3]/70 pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#10E8A3]">
              Applied AI
            </p>
            <h2 className="mt-2 font-display text-xl font-medium text-[#F4F6F5]">
              AI &amp; Automation Workflows
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#F4F6F5]">
              {industry.aiUseCases.map((item) => (
                <li key={item} className="border-l-2 border-[#10E8A3] pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#050C09] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-medium text-[#F4F6F5]">
              Plan a {industry.name} System
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9BA8A2]">
              Share your workflows, compliance requirements, and integration targets. We will prepare
              a focused architecture and delivery estimate.
            </p>

            <div className="mt-8 space-y-2 border-t border-[#1F2E27] pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9BA8A2]">
                Other Industries
              </p>
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/industries/${item.slug}`}
                  className="flex min-h-[44px] items-center justify-between rounded-lg border border-[#1F2E27] bg-[#0B1410] px-4 py-2 text-sm text-[#F4F6F5] hover:border-[#10E8A3]"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#10E8A3]" aria-hidden="true" />
                </Link>
              ))}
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
