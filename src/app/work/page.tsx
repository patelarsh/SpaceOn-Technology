import React from "react";
import type { Metadata } from "next";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { WorkPortfolioClient } from "@/components/WorkPortfolioClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Work & Case Studies",
  description:
    "Reference software and AI engineering case studies showcasing Spaceon Technology's architectural approach.",
};

export default async function WorkPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="Portfolio & Reference Architectures"
        title="Ideas Engineered Into Impact."
        description="Interactive demonstration case studies illustrating our AI pipelines, multi-tenant SaaS backends, and cross-platform mobile systems. Clearly identified as reference projects until verified client work is added."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
      />

      <section className="bg-[#050C09] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WorkPortfolioClient projects={cms.projects} />
        </div>
      </section>
    </>
  );
}
