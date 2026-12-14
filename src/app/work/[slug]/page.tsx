import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { ProjectMockup } from "@/components/home/ProjectMockup";

export const dynamic = "force-dynamic";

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

      <section className="border-b border-[#1F2E27] bg-[#0B1410] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <ProjectMockup project={project} />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#10E8A3]">
                  01 / Business Challenge
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#F4F6F5]">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#10E8A3]">
                  02 / Technical Solution
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#9BA8A2]">
                  {project.technicalSolution}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6">
                <h2 className="font-display text-lg font-bold text-[#F4F6F5]">
                  {project.isDemonstration ? "Demonstration Targets" : "Verified Outcomes"}
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#9BA8A2]">
                  {project.targetOutcomes.map((item) => (
                    <li key={item} className="border-l-2 border-[#10E8A3] pl-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6">
                <h2 className="font-display text-lg font-bold text-[#F4F6F5]">
                  Technology Stack
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#1F2E27] bg-[#111916] px-3 py-1 font-mono text-xs text-[#F4F6F5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact#inquiry-form"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] hover:bg-[#34F5B6]"
                >
                  <span>Build a Similar System</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1F2E27] bg-[#050C09] px-4 py-2.5 text-sm font-medium text-[#F4F6F5] hover:border-[#10E8A3]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Case Studies</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
