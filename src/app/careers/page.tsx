import React from "react";
import type { Metadata } from "next";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { CareersClient } from "@/components/CareersClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Spaceon Technology in Ahmedabad or remotely across AI engineering, full-stack software, and product design.",
};

export default async function CareersPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="Join Spaceon Technology"
        title="Build Software That Matters."
        description={`Open engineering and product design positions in ${cms.settings.location} and hybrid/remote collaboration.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <section className="bg-[#0B1410] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CareersClient jobs={cms.jobs} />
        </div>
      </section>
    </>
  );
}
