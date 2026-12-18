import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { ProjectMockup } from "@/components/home/ProjectMockup";
import { CaseModuleIcon, type CaseModuleKind } from "@/components/EnterpriseIcons";

export const dynamic = "force-dynamic";

const TECH_LOGO_MAP: Record<string, string> = {
  "next.js": "/tech-logos/nextjs.svg",
  nextjs: "/tech-logos/nextjs.svg",
  typescript: "/tech-logos/typescript.svg",
  react: "/tech-logos/react.svg",
  "react native": "/tech-logos/react-native.svg",
  python: "/tech-logos/python.svg",
  fastapi: "/tech-logos/fastapi.svg",
  postgresql: "/tech-logos/postgresql.svg",
  redis: "/tech-logos/redis.svg",
  docker: "/tech-logos/docker.svg",
  aws: "/tech-logos/aws.svg",
  azure: "/tech-logos/azure.svg",
  "google cloud": "/tech-logos/google-cloud.svg",
  flutter: "/tech-logos/flutter.svg",
  laravel: "/tech-logos/laravel.svg",
  php: "/tech-logos/php.svg",
  mysql: "/tech-logos/mysql.svg",
  mongodb: "/tech-logos/mongodb.svg",
  "node.js": "/tech-logos/nodejs.svg",
  nodejs: "/tech-logos/nodejs.svg",
  tailwind: "/tech-logos/tailwindcss.svg",
  "tailwind css": "/tech-logos/tailwindcss.svg",
  gemini: "/tech-logos/gemini.svg",
  openai: "/tech-logos/openai.svg",
  claude: "/tech-logos/claude.svg",
  langchain: "/tech-logos/langchain.svg",
  "vector databases": "/tech-logos/vector-databases.svg",
  wordpress: "/tech-logos/wordpress.svg",
  shopify: "/tech-logos/shopify.svg",
  moodle: "/tech-logos/moodle.svg",
  joomla: "/tech-logos/joomla.svg",
  android: "/tech-logos/android.svg",
  kotlin: "/tech-logos/kotlin.svg",
  swift: "/tech-logos/swift.svg",
  kubernetes: "/tech-logos/kubernetes.svg",
  angular: "/tech-logos/angular.svg",
  vue: "/tech-logos/vuejs.svg",
  "vue.js": "/tech-logos/vuejs.svg",
  go: "/tech-logos/go.svg",
  pytorch: "/tech-logos/pytorch.svg",
  tensorflow: "/tech-logos/tensorflow.svg",
  expo: "/tech-logos/expo.svg",
};

function resolveStackAsset(label: string): {
  logoSrc?: string;
  moduleKind: CaseModuleKind;
  kindLabel: string;
} {
  const normalized = label.trim().toLowerCase();
  const logoSrc = TECH_LOGO_MAP[normalized];
  if (logoSrc) {
    return { logoSrc, moduleKind: "architecture", kindLabel: "Technology" };
  }
  if (normalized.includes("website")) {
    return { moduleKind: "website", kindLabel: "Web Platform" };
  }
  if (normalized.includes("crm")) {
    return { moduleKind: "crm", kindLabel: "Operations CRM" };
  }
  if (normalized.includes("erp") || normalized.includes("invoice") || normalized.includes("documentation")) {
    return { moduleKind: "erp", kindLabel: "Trade & Billing ERP" };
  }
  if (normalized.includes("social")) {
    return { moduleKind: "social", kindLabel: "Brand Collateral" };
  }
  if (normalized.includes("panel") || normalized.includes("admin") || normalized.includes("teacher")) {
    return { moduleKind: "panels", kindLabel: "Role Workspace" };
  }
  if (normalized.includes("school") || normalized.includes("management") || normalized.includes("student")) {
    return { moduleKind: "education", kindLabel: "Education ERP" };
  }
  if (normalized.includes("app")) {
    return { moduleKind: "mobile", kindLabel: "Mobile Experience" };
  }
  if (normalized.includes("multilingual") || normalized.includes("language")) {
    return { moduleKind: "language", kindLabel: "Localization" };
  }
  if (normalized.includes("map") || normalized.includes("state") || normalized.includes("district")) {
    return { moduleKind: "geo", kindLabel: "Geo Directory" };
  }
  if (normalized.includes("ist") || normalized.includes("schedule") || normalized.includes("timing")) {
    return { moduleKind: "schedule", kindLabel: "Live Schedule" };
  }
  if (normalized.includes("volunteer") || normalized.includes("khidmat")) {
    return { moduleKind: "volunteer", kindLabel: "Community Network" };
  }
  return { moduleKind: "architecture", kindLabel: "Delivered Module" };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cms = await readCMSData();
  const project = cms.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await readCMSData();
  const project = cms.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = cms.projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const liveDomain = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : null;

  return (
    <>
      <PageHeader
        eyebrow={`${project.category} · ${project.clientLabel}`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Work", href: "/work" },
          { label: project.title },
        ]}
      />

      {/* Band 1: Obsidian Showcase Stage (unified client identity crest + 16:9 poster) */}
      <section className="border-b border-[#1F2E27] bg-[#050C09] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#1F2E27] bg-[#0B1410]">
            {project.clientLogoSrc ? (
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1F2E27] px-5 py-4 sm:px-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 shrink-0 items-center justify-center rounded-xl bg-[#F4F6F5] px-3.5 py-1.5">
                    <Image
                      src={project.clientLogoSrc}
                      alt={`${project.clientLabel} logo`}
                      width={132}
                      height={36}
                      unoptimized
                      className="h-7 w-auto max-w-[132px] object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-display text-base font-medium tracking-[-0.015em] text-[#F4F6F5]">
                      {project.clientLabel}
                    </p>
                    <p className="text-xs text-[#9BA8A2]">{project.category}</p>
                  </div>
                </div>
                {project.liveUrl && liveDomain ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-4 py-2 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
                  >
                    <span>Visit {liveDomain}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="rounded-lg border border-[#2B4036] bg-[#111916] px-3 py-1.5 text-xs font-medium text-[#C5D0CB]">
                    {project.isDemonstration ? "Reference Architecture" : "Production Client Delivery"}
                  </span>
                )}
              </div>
            ) : null}

            <ProjectMockup project={project} />
          </div>
        </div>
      </section>

      {/* Band 2: Soft Alabaster Engineering Dossier & Obsidian Stack Panel (SpaceOn 2-theme contrast) */}
      <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <article className="divide-y divide-[#E6ECE9] rounded-2xl border border-[#D3DDD8] bg-white">
              <div className="p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                    01
                  </span>
                  <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#111715] sm:text-2xl">
                    Business Challenge
                  </h2>
                </div>
                <p className="mt-3.5 text-base leading-relaxed text-[#111715]/90">
                  {project.challenge}
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                    02
                  </span>
                  <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#111715] sm:text-2xl">
                    Technical Solution
                  </h2>
                </div>
                <p className="mt-3.5 text-base leading-relaxed text-[#4A5852]">
                  {project.technicalSolution}
                </p>
              </div>
            </article>

            {project.modules && project.modules.length > 0 ? (
              <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                    03
                  </span>
                  <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#111715] sm:text-2xl">
                    Delivered Architecture & Modules
                  </h2>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.modules.map((mod, idx) => {
                    const { moduleKind } = resolveStackAsset(mod.title);
                    return (
                      <div
                        key={mod.title}
                        className="rounded-xl border border-[#E6ECE9] bg-[#F4F6F5]/70 p-5"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D3DDD8] bg-white">
                            <CaseModuleIcon
                              kind={moduleKind}
                              variant="light"
                              className="h-5 w-5"
                            />
                          </div>
                          <span className="font-display text-xs font-medium tabular-nums text-[#4A5852]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-base font-medium tracking-[-0.015em] text-[#111715]">
                          {mod.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                          {mod.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6 sm:p-7">
              <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#111715]">
                {project.isDemonstration ? "Demonstration Targets" : "Verified Outcomes"}
              </h2>
              <ul className="mt-5 divide-y divide-[#E6ECE9] text-sm text-[#4A5852]">
                {project.targetOutcomes.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
                    <span className="mt-0.5 shrink-0 font-display text-xs font-semibold tabular-nums text-[#046A49]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed text-[#111715]/85">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1F2E27] bg-gradient-to-b from-[#0E1713] to-[#050C09] p-6 text-[#F4F6F5] sm:p-7">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#F4F6F5]">
                  Technology & Platform Stack
                </h2>
                <span className="text-xs font-medium tabular-nums text-[#9BA8A2]">
                  {project.techStack.length} capabilities
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {project.techStack.map((tech) => {
                  const { logoSrc, moduleKind, kindLabel } = resolveStackAsset(tech);
                  return (
                    <div
                      key={tech}
                      className="flex items-center gap-3 rounded-xl border border-[#1F2E27] bg-[#0B1410] p-3"
                    >
                      {logoSrc ? (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F4F6F5] p-1.5">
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
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2E27] bg-[#111916]">
                          <CaseModuleIcon
                            kind={moduleKind}
                            variant="dark"
                            className="h-5 w-5"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-sm font-medium leading-snug text-[#F4F6F5]">
                          {tech}
                        </p>
                        <p className="text-xs text-[#9BA8A2]">{kindLabel}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-[#1F2E27] pt-5">
                <Link
                  href="/contact#inquiry-form"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
                >
                  Build a Similar System
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <Link
                href="/work"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#111715] underline decoration-[#C5D0CB] underline-offset-4 transition-colors hover:text-[#046A49] hover:decoration-[#046A49]"
              >
                All Case Studies
              </Link>
              {project.liveUrl && liveDomain ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D3DDD8] bg-white px-4 py-2 text-sm font-medium text-[#111715] transition-colors hover:border-[#046A49] hover:text-[#046A49]"
                >
                  <span>Visit {liveDomain}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Obsidian Related Case Studies Editorial Index */}
      {relatedProjects.length > 0 ? (
        <section className="border-b border-[#1F2E27] bg-[#050C09] py-14 text-[#F4F6F5] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#10E8A3]">Next in Portfolio</p>
                <h2 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.024em] text-[#F4F6F5] sm:text-3xl">
                  Explore Related Case Studies
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#F4F6F5] underline decoration-[#2B4036] underline-offset-4 transition-colors hover:text-[#10E8A3] hover:decoration-[#10E8A3]"
              >
                All case studies
              </Link>
            </div>

            <div className="divide-y divide-[#1F2E27] border-y border-[#1F2E27]">
              {relatedProjects.map((item, idx) => {
                const fallbackPoster: Record<string, string> = {
                  pipeline: "/images/case-freight.jpg",
                  telemetry: "/images/case-knowledge.jpg",
                  commerce: "/images/case-saas.jpg",
                  logistics: "/images/case-field.jpg",
                };
                const thumbSrc =
                  item.imageSrc || fallbackPoster[item.mockupType] || "/images/case-freight.jpg";

                return (
                  <Link
                    key={item.id}
                    href={`/work/${item.slug}`}
                    className="group grid min-h-[44px] grid-cols-1 items-center gap-5 py-6 transition-colors hover:bg-[#0B1410]/70 sm:px-3 md:grid-cols-12 md:gap-8 md:py-7"
                  >
                    <div className="md:col-span-4 lg:col-span-3">
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#1F2E27] bg-[#0B1410]">
                        <Image
                          src={thumbSrc}
                          alt={`${item.title} preview`}
                          width={640}
                          height={360}
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>

                    <div className="min-w-0 md:col-span-6 lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-display text-xs font-semibold tabular-nums text-[#10E8A3]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-xs font-medium text-[#9BA8A2]">
                          {item.category}
                        </span>
                        {item.clientLogoSrc ? (
                          <span className="inline-flex h-6 items-center rounded-md bg-[#F4F6F5] px-2 py-0.5">
                            <Image
                              src={item.clientLogoSrc}
                              alt={`${item.clientLabel} logo`}
                              width={80}
                              height={20}
                              unoptimized
                              className="h-4 w-auto max-w-[80px] object-contain"
                            />
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-2 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-[#F4F6F5] transition-colors group-hover:text-[#10E8A3]">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9BA8A2]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex items-center md:col-span-2 md:justify-end">
                      <span className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#F4F6F5] underline decoration-[#2B4036] underline-offset-4 transition-colors group-hover:text-[#10E8A3] group-hover:decoration-[#10E8A3]">
                        Read study
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
