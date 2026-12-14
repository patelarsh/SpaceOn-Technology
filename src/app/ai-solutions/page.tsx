import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { AISolutionsSection } from "@/components/home/AISolutionsSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Artificial Intelligence Solutions",
  description:
    "Explore autonomous AI agents, document intelligence, conversational copilots, enterprise RAG assistants, multimodal AI, and workflow automation.",
};

export default async function AISolutionsPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="AI-First Engineering"
        title="Intelligence Beyond Automation."
        description="Production AI architectures that connect securely to your internal data, enforce authorization boundaries, and execute auditable workflows."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "AI Solutions" }]}
      />

      <AISolutionsSection solutions={cms.aiSolutions} />

      <section className="bg-[#050C09] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#10E8A3]">
              Full Capability Catalog
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-[#F4F6F5]">
              Six Applied AI Systems Built for Real Operations
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {cms.aiSolutions.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#1F2E27] bg-[#0B1410] p-6 sm:p-8"
              >
                <div>
                  <span className="text-xs font-medium text-[#10E8A3]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[#F4F6F5]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9BA8A2]">
                    {item.summary}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-[#1F2E27] pt-5 text-sm">
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#9BA8A2]">Input</dt>
                      <dd className="mt-0.5 text-[#F4F6F5]">{item.pipelineInput}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#9BA8A2]">Processing</dt>
                      <dd className="mt-0.5 text-[#F4F6F5]">{item.pipelineProcess}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-[#9BA8A2]">Outcome</dt>
                      <dd className="mt-0.5 text-[#10E8A3]">{item.pipelineOutcome}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 border-t border-[#1F2E27] pt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.supportedModels.map((m) => (
                      <span
                        key={m}
                        className="rounded border border-[#1F2E27] bg-[#050C09] px-2 py-0.5 font-mono text-[11px] text-[#9BA8A2]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/contact#inquiry-form"
                    className="inline-flex min-h-[44px] items-center rounded-lg bg-[#10E8A3] px-4 py-2 text-xs font-semibold text-[#050C09] hover:bg-[#34F5B6]"
                  >
                    Architect This Workflow
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
