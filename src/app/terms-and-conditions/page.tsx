import React from "react";
import type { Metadata } from "next";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions governing use of the Spaceon Technology website.",
};

export default async function TermsPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="Legal Terms"
        title="Terms and Conditions"
        description={`Terms governing access to ${cms.settings.companyName} digital properties and reference materials.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms and Conditions" }]}
      />

      <section className="bg-[#0B1410] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-[#9BA8A2] sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F4F6F5]">
              1. Informational Scope
            </h2>
            <p className="mt-3">
              Content published on this site, including technical articles and demonstration
              reference architectures, is provided for informational evaluation and does not create
              a binding statement of work until a formal written agreement is executed.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#F4F6F5]">
              2. Intellectual Property
            </h2>
            <p className="mt-3">
              All Spaceon Technology branding, source diagrams, and editorial copy remain the
              intellectual property of {cms.settings.companyName} unless stated otherwise in a
              client contract.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#F4F6F5]">
              3. Acceptable Use
            </h2>
            <p className="mt-3">
              Automated scraping, unauthorized intrusion attempts against CMS endpoints, or abusive
              submissions to inquiry endpoints are prohibited.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#F4F6F5]">
              4. Governing Jurisdiction
            </h2>
            <p className="mt-3">
              These terms are governed by the applicable laws of India, with jurisdiction in
              Ahmedabad, Gujarat, unless superseded by an executed master services agreement.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
