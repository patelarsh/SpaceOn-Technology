import React from "react";
import type { Metadata } from "next";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Spaceon Technology.",
};

export default async function PrivacyPolicyPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="Legal & Data Governance"
        title="Privacy Policy"
        description={`How ${cms.settings.companyName} collects, uses, and protects information submitted through this website.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-[#0B1410] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-[#9BA8A2] sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F4F6F5]">
              1. Information You Provide
            </h2>
            <p className="mt-3">
              When you submit a project inquiry or career application, we collect the contact
              details, project scope information, and optional files you explicitly submit.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#F4F6F5]">
              2. How We Use Information
            </h2>
            <p className="mt-3">
              Submitted details are used solely to evaluate project inquiries, prepare technical
              scoping proposals, respond to candidate applications, and maintain operational
              security. We do not sell personal contact data to third parties.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#F4F6F5]">
              3. Cookies &amp; Session Storage
            </h2>
            <p className="mt-3">
              Essential HTTP-only session cookies are used exclusively to authenticate authorized
              administrators in the CMS console.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#F4F6F5]">
              4. Data Requests &amp; Contact
            </h2>
            <p className="mt-3">
              To request deletion or updates to submitted inquiry records, email{" "}
              <a href={`mailto:${cms.settings.email}`} className="text-[#10E8A3] underline">
                {cms.settings.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
