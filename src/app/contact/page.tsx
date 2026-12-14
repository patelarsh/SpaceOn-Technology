import React from "react";
import type { Metadata } from "next";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { InquiryForm } from "@/components/InquiryForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project or technical consultation with Spaceon Technology in Ahmedabad, India.",
};

export default async function ContactPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="Project Discovery"
        title="The Future Starts With a Conversation."
        description="Have an ambitious idea? Share your technical goals, timeline, and budget range to start a focused engineering conversation."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-[#0B1410] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#1F2E27] bg-[#050C09] p-6">
              <p className="text-xs font-medium text-[#10E8A3]">
                Headquarters
              </p>
              <h2 className="mt-2 font-display text-xl font-medium text-[#F4F6F5]">
                {cms.settings.companyName}
              </h2>
              <p className="mt-2 text-sm text-[#9BA8A2]">{cms.settings.officeAddress}</p>
              <dl className="mt-6 space-y-4 border-t border-[#1F2E27] pt-5 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[#9BA8A2]">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${cms.settings.email}`}
                      className="text-[#F4F6F5] hover:text-[#10E8A3]"
                    >
                      {cms.settings.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[#9BA8A2]">Phone</dt>
                  <dd className="mt-1 text-[#F4F6F5]">{cms.settings.phone}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[#9BA8A2]">Region</dt>
                  <dd className="mt-1 text-[#F4F6F5]">{cms.settings.location} (Serving Global Teams)</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-[#1F2E27] bg-[#050C09] p-6">
              <h3 className="font-display text-lg font-medium text-[#F4F6F5]">
                What Happens After Submission
              </h3>
              <ol className="mt-4 space-y-3 text-sm text-[#9BA8A2]">
                <li>01 / Your brief and attachments are stored securely in our inquiry queue.</li>
                <li>02 / An engineering lead reviews your functional and technical context.</li>
                <li>03 / We schedule a discovery session to align on architecture and scope.</li>
              </ol>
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
