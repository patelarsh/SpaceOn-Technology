import React from "react";
import type { Metadata } from "next";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { WorkPortfolioClient } from "@/components/WorkPortfolioClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Work & Case Studies",
  description:
    "Client software and AI engineering case studies showcasing SpaceOn Technology's architectural approach.",
};

export default async function WorkPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="Portfolio & Client Deliveries"
        title="Ideas Engineered Into Impact."
        description="Production client platforms built by SpaceOn Technology alongside reference architectures across AI pipelines, SaaS operations, and mobile systems."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
      />

      <section className="scroll-mt-24 border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WorkPortfolioClient projects={cms.projects} />
        </div>
      </section>
    </>
  );
}
