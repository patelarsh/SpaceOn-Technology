import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { PillarIcon, ServiceIcon } from "@/components/EnterpriseIcons";
import { MagneticLink, RevealBlock } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SpaceOn Technology in Ahmedabad, India: our vision, mission, engineering philosophy, and studio structure.",
};

const ENGINEERING_PRINCIPLES = [
  {
    code: "01",
    title: "Architecture Before Aesthetics",
    body: "Every visual layer sits on clear relational schemas, role-based permission boundaries, and predictable failure handling.",
  },
  {
    code: "02",
    title: "Verifiable AI Behavior",
    body: "Retrieval queries enforce access rules, agent writes include approval checkpoints, and model outputs run against evaluation sets.",
  },
  {
    code: "03",
    title: "Honest Communication",
    body: "We report real engineering progress, surface technical trade-offs early, and avoid inflated metrics or hidden scope assumptions.",
  },
  {
    code: "04",
    title: "Built for Long-Term Ownership",
    body: "Clear documentation, typed TypeScript and Python codebases, and reproducible containers make handover or co-development predictable.",
  },
];

const STUDIO_DISCIPLINES = [
  {
    code: "01",
    slug: "artificial-intelligence-machine-learning",
    title: "Applied AI & Retrieval Architecture",
    scope: "RAG Pipelines · Tool-Using Agents · Evals",
    summary:
      "Architects design semantic search, permission-checked document extraction, and evaluation harnesses directly tied to client operational data.",
    href: "/services/artificial-intelligence-machine-learning",
    actionLabel: "Explore AI practice",
  },
  {
    code: "02",
    slug: "custom-software-development",
    title: "Full-Stack Product & ERP Systems",
    scope: "Web Portals · Custom CRM · Export & School ERP",
    summary:
      "Engineering squads ship unified operational platforms replacing fragmented spreadsheets, billing tools, and disconnected customer workflows.",
    href: "/services/custom-software-development",
    actionLabel: "Explore software practice",
  },
  {
    code: "03",
    slug: "cloud-devops",
    title: "Cloud Reliability & Design Systems",
    scope: "Type-Safe UI · Containers · CI/CD",
    summary:
      "Builders maintain accessible design tokens, responsive cross-device interfaces, and automated container deployments for zero-downtime releases.",
    href: "/services/cloud-devops",
    actionLabel: "Explore cloud practice",
  },
];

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

      {/* Band 1: Soft Alabaster Studio Monograph (Surfaces over Borders, alternating from dark header) */}
      <section className="scroll-mt-24 border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            <div className="flex flex-col justify-between divide-y divide-[#E6ECE9] overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)] lg:col-span-6">
              <div className="p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                    01
                  </span>
                  <span className="text-xs font-medium text-[#046A49]">Vision</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-medium leading-[1.18] tracking-[-0.024em] text-[#111715] sm:text-[1.75rem]">
                  Software where applied AI and disciplined architecture reinforce each other.
                </h2>
                <p className="mt-3.5 text-sm leading-relaxed text-[#4A5852] sm:text-base">
                  Too many AI initiatives stall between prototype notebooks and production user
                  flows. SpaceOn Technology exists to close that gap by combining full-stack systems
                  engineering, human-centered product design, and accountable cloud operations under
                  one roof.
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                    02
                  </span>
                  <span className="text-xs font-medium text-[#046A49]">Mission</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5852] sm:text-base">
                  Deliver dependable, measurable digital products that eliminate manual friction,
                  respect data governance boundaries, and adapt cleanly as client requirements evolve.
                </p>
              </div>

              <div className="flex flex-col items-stretch gap-2.5 bg-[#E6ECE9]/55 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8 sm:py-6">
                <MagneticLink
                  href="/contact#inquiry-form"
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  Discuss Your Project
                </MagneticLink>
                <Link
                  href="/work"
                  className="inline-flex min-h-[44px] items-center justify-center text-sm font-medium text-[#111715] underline decoration-[#C5D0CB] underline-offset-4 transition-colors hover:text-[#046A49] hover:decoration-[#046A49] sm:justify-start"
                >
                  View Client Case Studies
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#050C09]">
                <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden">
                  <Image
                    src="/images/studio-engineering.jpg"
                    alt="SpaceOn Technology architects reviewing software systems in a modern studio"
                    width={1344}
                    height={756}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2E27] bg-[#0B1410] px-6 py-4">
                  <div>
                    <p className="text-xs font-medium text-[#10E8A3]">
                      ISO 9001:2015 Certified Studio
                    </p>
                    <p className="mt-0.5 font-display text-sm font-medium text-[#F4F6F5]">
                      {cms.settings.companyName} · {cms.settings.location}
                    </p>
                  </div>
                  <Link
                    href="/services"
                    className="inline-flex min-h-[44px] items-center text-xs font-medium text-[#F4F6F5] underline decoration-[#2B4036] underline-offset-4 transition-colors hover:text-[#10E8A3] hover:decoration-[#10E8A3]"
                  >
                    7 Engineering Practices
                  </Link>
                </figcaption>
              </figure>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Band 2: Obsidian Engineering Philosophy (Dark surface contrast with tonal elevated cards) */}
      <section className="scroll-mt-24 border-b border-[#1F2E27] bg-[#050C09] py-16 text-[#F4F6F5] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="grid grid-cols-1 gap-6 border-b border-[#1F2E27] pb-10 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#10E8A3]">Engineering Philosophy</p>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#F4F6F5]">
                Four principles guiding every build.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#9BA8A2] sm:text-base">
                Clean system schemas, verifiable AI output boundaries, and direct engineer-to-founder
                collaboration form the baseline of every engagement.
              </p>
            </div>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ENGINEERING_PRINCIPLES.map((item) => (
              <RevealBlock
                key={item.code}
                className="rounded-2xl bg-[#0B1410] p-6 transition-colors duration-200 hover:bg-[#101C16] sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#050C09]">
                    <PillarIcon code={item.code} className="h-6 w-6" />
                  </div>
                  <span className="font-display text-xs font-semibold tabular-nums text-[#10E8A3]">
                    {item.code}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.02em] text-[#F4F6F5]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C5D0CB] sm:text-[15px]">
                  {item.body}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Soft Alabaster Studio Squads & Practice Ownership (replaces dashed wireframe placeholders) */}
      <section className="scroll-mt-24 border-b border-[#D3DDD8] bg-[#F4F6F5] py-16 text-[#111715] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="flex flex-col gap-5 border-b border-[#D3DDD8] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#046A49]">Studio Ownership</p>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#111715]">
                Structured around accountable engineering teams.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5852] sm:text-base">
                Rather than handing specifications across disconnected contractors, each engagement
                pairs dedicated AI, full-stack, and infrastructure specialists directly with your
                stakeholders.
              </p>
            </div>
            <Link
              href="/careers"
              className="inline-flex min-h-[44px] shrink-0 items-center self-start text-sm font-medium text-[#111715] underline decoration-[#C5D0CB] underline-offset-4 transition-colors hover:text-[#046A49] hover:decoration-[#046A49]"
            >
              Explore Open Roles
            </Link>
          </RevealBlock>

          <div className="mt-8 grid grid-cols-1 divide-y divide-[#E6ECE9] overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)] sm:mt-10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {STUDIO_DISCIPLINES.map((discipline) => (
              <RevealBlock
                key={discipline.code}
                className="flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#050C09]">
                      <ServiceIcon slug={discipline.slug} className="h-5 w-5" />
                    </div>
                    <span className="font-display text-xs font-semibold tabular-nums text-[#046A49]">
                      {discipline.code}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-medium text-[#4A5852]">{discipline.scope}</p>
                  <h3 className="mt-1.5 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-[#111715]">
                    {discipline.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5852]">
                    {discipline.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4">
                  <Link
                    href={discipline.href}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#111715] underline decoration-[#C5D0CB] underline-offset-4 transition-colors hover:text-[#046A49] hover:decoration-[#046A49]"
                  >
                    {discipline.actionLabel}
                  </Link>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
