import React from "react";
import type { Metadata } from "next";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { InsightsDirectoryClient } from "@/components/InsightsDirectoryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & Engineering Blog",
  description:
    "Engineering notes on artificial intelligence, software architecture, business automation, emerging technologies, and product development.",
};

export default async function InsightsPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="Engineering Journal"
        title="Insights & Technical Notes."
        description="Practical perspectives from our engineers covering applied AI, distributed software design, automation guardrails, and web performance."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
      />

      <section className="scroll-mt-24 border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsDirectoryClient articles={cms.articles} />
        </div>
      </section>
    </>
  );
}
