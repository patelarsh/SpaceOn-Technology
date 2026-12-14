import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIcon } from "@/components/EnterpriseIcons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SpaceOn Technology services across AI & Machine Learning, Custom Software, Web Development, Mobile Apps, SaaS, Cloud & DevOps, and UI/UX Design.",
};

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

export default async function ServicesPage() {
  const cms = await readCMSData();

  return (
    <>
      <PageHeader
        eyebrow="Engineering Capabilities"
        title="Technology That Moves Your Business Forward."
        description="Seven specialized engineering and design practices structured to take products from initial system architecture to resilient production operations."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-[#F4F6F5] py-16 text-[#111715] sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {cms.services.map((service) => {
            const media = SERVICE_MEDIA[service.slug] ?? SERVICE_MEDIA["custom-software-development"];
            return (
              <article
                key={service.id}
                className="grid grid-cols-1 gap-8 rounded-xl border border-[#D3DDD8] bg-[#E6ECE9] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D3DDD8] bg-[#0B1410]">
                      <ServiceIcon slug={service.slug} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#046A49]">{service.order}</span>
                    <span className="text-xs text-[#4A5852]">{service.engagementFormat}</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-medium text-[#111715] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5852] sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {service.deliverables.map((d, idx) => (
                      <li key={d} className="flex items-baseline gap-2.5 text-sm text-[#111715]">
                        <span className="tabular-nums font-mono text-xs text-[#046A49]">
                          0{idx + 1}
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] hover:bg-[#34F5B6]"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact#inquiry-form"
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D3DDD8] bg-white px-4 py-2.5 text-sm font-medium text-[#111715] hover:border-[#046A49]"
                    >
                      Request Scope Call
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[#D3DDD8] bg-[#050C09]">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    width={1344}
                    height={756}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
