import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { PillarIcon } from "@/components/EnterpriseIcons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Spaceon Technology in Ahmedabad, India: our vision, mission, engineering philosophy, and leadership framework.",
};

export default async function AboutPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="About SpaceOn Technology · ISO 9001:2015 Certified"
        title="Built for What's Next."
        description={`Based in ${cms.settings.location}, SpaceOn Technology builds software systems and production AI applications for startups, growing businesses, and enterprise teams.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="border-b border-[#1F2E27] bg-[#0B1410] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#10E8A3]">
                Vision
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium text-[#F4F6F5]">
                Software where applied AI and disciplined architecture reinforce each other.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9BA8A2] sm:text-base">
                Too many AI initiatives stall between prototype notebooks and production user flows.
                SpaceOn Technology exists to close that gap by combining full-stack systems
                engineering, human-centered product design, and accountable cloud operations under
                one roof.
              </p>
            </div>

            <div className="border-t border-[#1F2E27] pt-6">
              <p className="text-xs font-medium text-[#10E8A3]">
                Mission
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#9BA8A2] sm:text-base">
                Deliver dependable, measurable digital products that eliminate manual friction,
                respect data governance boundaries, and adapt cleanly as client requirements evolve.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-xl border border-[#1F2E27] bg-[#050C09]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/studio-engineering.jpg"
                  alt="SpaceOn Technology architects reviewing software systems in a modern studio"
                  width={1344}
                  height={756}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2E27] bg-[#050C09] px-6 py-4">
                <div>
                  <p className="text-xs font-medium text-[#10E8A3]">
                    ISO 9001:2015 Certified Company
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4F6F5]">
                    {cms.settings.companyName} · {cms.settings.location}
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-16 text-[#111715] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#046A49]">
              Engineering Philosophy
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-[#111715]">
              Four principles guiding every build
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                code: "01",
                title: "Architecture Before Aesthetics",
                body: "Every visual layer sits on clear relational schemas, permission boundaries, and predictable failure handling.",
              },
              {
                code: "02",
                title: "Verifiable AI Behavior",
                body: "Retrieval queries enforce access rules, agent writes include approval checkpoints, and model outputs run against evaluation sets.",
              },
              {
                code: "03",
                title: "Honest Communication",
                body: "We report real progress, surface technical trade-offs early, and avoid inflated metrics or hidden scope assumptions.",
              },
              {
                code: "04",
                title: "Built for Long-Term Ownership",
                body: "Clean documentation, typed TypeScript and Python codebases, and reproducible containers make handover or co-development predictable.",
              },
            ].map((item) => (
              <div
                key={item.code}
                className="rounded-xl border border-[#D3DDD8] bg-[#E6ECE9] p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D3DDD8] bg-[#0B1410]">
                    <PillarIcon code={item.code} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-[#046A49]">{item.code}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#111715]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Placeholders (R-23 / R-38 compliant: no fabricated executives) */}
      <section className="border-b border-[#1F2E27] bg-[#050C09] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#10E8A3]">
                Leadership &amp; Team
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#F4F6F5]">
                Leadership Profiles
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#9BA8A2]">
                Reserved for verified leadership biographies and portraits. No synthetic profiles
                are displayed.
              </p>
            </div>
            <Link
              href="/careers"
              className="inline-flex min-h-[44px] items-center self-start rounded-lg border border-[#1F2E27] bg-[#0B1410] px-5 py-2.5 text-sm font-medium text-[#F4F6F5] hover:border-[#10E8A3]"
            >
              Join Our Team
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              "Engineering Leadership",
              "AI Architecture Leadership",
              "Product & Delivery Leadership",
            ].map((slot) => (
              <div
                key={slot}
                className="rounded-xl border border-dashed border-[#1F2E27] bg-[#0B1410] p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#1F2E27] bg-[#050C09] font-mono text-xs text-[#10E8A3]">
                  [IMG]
                </div>
                <p className="mt-4 font-mono text-xs text-[#9BA8A2]">
                  [Leadership Profile Placeholder]
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#F4F6F5]">
                  {slot}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9BA8A2]">
                  Awaiting verified executive name, title, and portrait from SpaceOn Technology.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
