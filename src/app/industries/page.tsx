import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { IndustryIcon } from "@/components/EnterpriseIcons";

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

      <section className="bg-[#0B1410] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {cms.industries.map((industry) => (
            <article
              key={industry.id}
              className="flex flex-col justify-between rounded-xl border border-[#1F2E27] bg-[#050C09] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2E27] bg-[#0B1410]">
                    <IndustryIcon slug={industry.slug} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-[#10E8A3]">{industry.sectorCode}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-medium text-[#F4F6F5]">
                  {industry.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9BA8A2]">
                  {industry.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#1F2E27] pt-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-[#9BA8A2]">
                      Software Systems
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#F4F6F5]">
                      {industry.solutionsBuilt.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#10E8A3]">
                      AI Use Cases
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#F4F6F5]">
                      {industry.aiUseCases.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#1F2E27] pt-5">
                <Link
                  href={`/industries/${industry.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] hover:bg-[#34F5B6]"
                >
                  <span>Explore {industry.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
