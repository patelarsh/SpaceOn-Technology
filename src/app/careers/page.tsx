import React from "react";
import type { Metadata } from "next";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { CareersClient } from "@/components/CareersClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join SpaceOn Technology in Ahmedabad or remotely across AI engineering, full-stack software, and product design.",
};

export default async function CareersPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="Join SpaceOn Technology"
        title="Build Software That Matters."
        description={`Open engineering and product design positions in ${cms.settings.location} with hybrid and remote collaboration.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <section className="scroll-mt-24 border-b border-[#D3DDD8] bg-[#F4F6F5] py-16 text-[#111715] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CareersClient jobs={cms.jobs} />
        </div>
      </section>
    </>
  );
}
