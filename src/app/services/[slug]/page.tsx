import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIcon } from "@/components/EnterpriseIcons";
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

      <section className="border-b border-[#1F2E27] bg-[#0B1410] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#1F2E27] bg-[#050C09]">
              <Image
                src={media.src}
                alt={media.alt}
                width={1344}
                height={756}
                priority
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="mt-6 rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6">
              <div className="flex items-center gap-3">
                <ServiceIcon slug={service.slug} className="h-6 w-6" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#10E8A3]">
                  Ideal Engagement Fit
                </p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#F4F6F5]">{service.idealFor}</p>
              <p className="mt-4 font-mono text-xs text-[#10E8A3]">
                Delivery Format: {service.engagementFormat}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6">
              <h2 className="font-display text-xl font-medium text-[#F4F6F5]">
                Included Capabilities
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <li key={item} className="border-l-2 border-[#10E8A3] pl-3 text-sm text-[#F4F6F5]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6">
              <h2 className="font-display text-xl font-medium text-[#F4F6F5]">
                Architecture Focus
              </h2>
              <ul className="mt-4 space-y-3">
                {service.architectureFocus.map((point) => (
                  <li key={point} className="border-l-2 border-[#2B4036] pl-3 text-sm text-[#9BA8A2]">
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6">
              <h2 className="font-display text-xl font-medium text-[#F4F6F5]">
                Supported Stack for {service.shortTitle}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#1F2E27] bg-[#111916] px-3 py-1.5 font-mono text-xs text-[#F4F6F5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#1F2E27] bg-[#050C09] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#10E8A3]">
              Scope This Practice
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-[#F4F6F5]">
              Discuss Your {service.shortTitle} Initiative
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9BA8A2]">
              Tell us about your current architecture, timeline, and objectives. Our engineering
              leads will prepare a practical scoping call.
            </p>

            <div className="mt-8 space-y-3 border-t border-[#1F2E27] pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9BA8A2]">
                Related Practices
              </p>
              {otherServices.map((other) => (
                <Link
                  key={other.id}
                  href={`/services/${other.slug}`}
                  className="flex min-h-[44px] items-center justify-between rounded-lg border border-[#1F2E27] bg-[#0B1410] px-4 py-2.5 text-sm text-[#F4F6F5] hover:border-[#10E8A3]"
                >
                  <span>{other.title}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#10E8A3]" aria-hidden="true" />
                </Link>
              ))}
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
