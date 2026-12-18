import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { readCMSData } from "@/lib/cms";
import { resolveStackAsset } from "@/lib/tech-icons";
import { PageHeader } from "@/components/PageHeader";
import { CaseModuleIcon, ServiceIcon } from "@/components/EnterpriseIcons";
import { InquiryForm } from "@/components/InquiryForm";

const SERVICE_MEDIA: Record<string, { src: string; alt: string }> = {
  "artificial-intelligence-machine-learning": {
    src: "/images/ai-architecture-core.jpg",
    alt: "Enterprise AI compute cluster with optical fiber interconnects",
  },
  "custom-software-development": {
    src: "/images/studio-engineering.jpg",
    alt: "Architects reviewing enterprise software architecture",
  },
  "web-development": {
    src: "/images/case-knowledge.jpg",
    alt: "Web application interface on studio workstation",
  },
  "mobile-app-development": {
    src: "/images/case-field.jpg",
    alt: "Cross-platform mobile and tablet dispatch system",
  },
  "saas-product-development": {
    src: "/images/case-saas.jpg",
    alt: "Multi-tenant SaaS telemetry across dual monitors",
  },
  "cloud-devops": {
    src: "/images/case-freight.jpg",
    alt: "Cloud operations workstation overlooking shipping port",
  },
  "ui-ux-design": {
    src: "/images/hero-enterprise-core.jpg",
    alt: "Architectural prism core representing tokenized design systems",
  },
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cms = await readCMSData();
  const service = cms.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await readCMSData();
  const service = cms.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = cms.services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const media = SERVICE_MEDIA[service.slug] ?? SERVICE_MEDIA["custom-software-development"];

  return (
    <>
      <PageHeader
        eyebrow={`Practice ${service.order}`}
        title={service.title}
        description={service.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      />

      {/* Band 1: Soft Alabaster Practice Breakdown & Obsidian Engagement Anchor */}
      <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          {/* Left 5 Cols: Real Practice Visual & Obsidian Engagement Fit Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#D3DDD8] bg-[#050C09]">
              <Image
                src={media.src}
                alt={media.alt}
                width={1344}
                height={756}
                priority
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="rounded-2xl border border-[#1F2E27] bg-gradient-to-b from-[#0E1713] to-[#050C09] p-6 text-[#F4F6F5] sm:p-7">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1F2E27] bg-[#0B1410]">
                  <ServiceIcon slug={service.slug} className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#10E8A3]">Engagement Profile</p>
                  <h2 className="font-display text-lg font-medium tracking-[-0.02em] text-[#F4F6F5]">
                    Ideal Engagement Fit
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#C5D0CB] sm:text-[15px]">
                {service.idealFor}
              </p>

              <div className="mt-5 border-t border-[#1F2E27] pt-4">
                <p className="text-xs font-medium text-[#9BA8A2]">Delivery Format</p>
                <p className="mt-1 font-display text-sm font-medium tracking-[-0.01em] text-[#F4F6F5]">
                  {service.engagementFormat}
                </p>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Unified Architectural Sheet + Supported Stack with Official SVG Marks */}
          <div className="space-y-6 lg:col-span-7">
            <article className="divide-y divide-[#E6ECE9] rounded-2xl border border-[#D3DDD8] bg-white">
              <div className="p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                    01
                  </span>
                  <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#111715] sm:text-2xl">
                    Included Capabilities
                  </h2>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
                  {service.deliverables.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 border-b border-[#E6ECE9]/80 pb-3 text-sm text-[#111715]"
                    >
                      <span className="shrink-0 font-display text-xs font-semibold tabular-nums text-[#046A49]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                    02
                  </span>
                  <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#111715] sm:text-2xl">
                    Architecture Focus
                  </h2>
                </div>

                <ul className="mt-5 divide-y divide-[#E6ECE9]">
                  {service.architectureFocus.map((point, idx) => (
                    <li
                      key={point}
                      className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0 text-sm text-[#4A5852]"
                    >
                      <span className="mt-0.5 shrink-0 font-display text-xs font-semibold tabular-nums text-[#046A49]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed text-[#111715]/85">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                    03
                  </span>
                  <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#111715] sm:text-2xl">
                    Supported Stack for {service.shortTitle}
                  </h2>
                </div>
                <span className="text-xs font-medium tabular-nums text-[#4A5852]">
                  {service.technologies.length} technologies
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.technologies.map((tech) => {
                  const { logoSrc, moduleKind, kindLabel } = resolveStackAsset(tech);
                  return (
                    <div
                      key={tech}
                      className="flex items-center gap-3.5 rounded-xl border border-[#E6ECE9] bg-[#F4F6F5]/75 p-3"
                    >
                      {logoSrc ? (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D3DDD8] bg-white p-1.5">
                          <Image
                            src={logoSrc}
                            alt=""
                            aria-hidden="true"
                            width={24}
                            height={24}
                            unoptimized
                            className="h-6 w-6 object-contain"
                          />
                        </div>
                      ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D3DDD8] bg-white">
                          <CaseModuleIcon
                            kind={moduleKind}
                            variant="light"
                            className="h-5 w-5"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-sm font-medium leading-snug text-[#111715]">
                          {tech}
                        </p>
                        <p className="text-xs text-[#4A5852]">{kindLabel}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Obsidian Practice Scoping & Hairline Related Practices Index */}
      <section className="border-b border-[#1F2E27] bg-[#050C09] py-16 text-[#F4F6F5] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#10E8A3]">Scope This Practice</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.024em] text-[#F4F6F5]">
              Discuss Your {service.shortTitle} Initiative
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9BA8A2] sm:text-base">
              Tell us about your current architecture, timeline, and objectives. Our engineering
              leads will prepare a practical scoping call.
            </p>

            <div className="mt-10">
              <p className="text-xs font-medium text-[#9BA8A2]">Related Practices</p>
              <div className="mt-3 divide-y divide-[#1F2E27] border-y border-[#1F2E27]">
                {otherServices.map((other) => (
                  <Link
                    key={other.id}
                    href={`/services/${other.slug}`}
                    className="group flex min-h-[44px] items-center justify-between gap-4 py-4 transition-colors hover:bg-[#0B1410]/70 sm:px-2"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2E27] bg-[#0B1410]">
                        <ServiceIcon slug={other.slug} className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-xs font-medium tabular-nums text-[#9BA8A2]">
                          Practice {other.order}
                        </p>
                        <p className="font-display text-sm font-medium leading-snug text-[#F4F6F5] transition-colors group-hover:text-[#10E8A3]">
                          {other.title}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 text-xs font-medium text-[#F4F6F5] underline decoration-[#2B4036] underline-offset-4 transition-colors group-hover:text-[#10E8A3] group-hover:decoration-[#10E8A3]">
                      Explore
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm defaultService={service.title} />
          </div>
        </div>
      </section>
    </>
  );
}
