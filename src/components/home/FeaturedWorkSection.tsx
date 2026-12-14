"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/lib/types";
import { RevealBlock } from "../MotionPrimitives";
import { ProjectMockup } from "./ProjectMockup";

interface FeaturedWorkSectionProps {
  projects: ProjectItem[];
}

export function FeaturedWorkSection({ projects }: FeaturedWorkSectionProps) {
  const displayProjects = projects.slice(0, 4);
  const [activeId, setActiveId] = useState(displayProjects[0]?.id ?? "");
  const activeProject =
    displayProjects.find((p) => p.id === activeId) ?? displayProjects[0];

  if (!activeProject) return null;

  return (
    <section className="border-b border-[#1F2E27] bg-[#050C09] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <RevealBlock>
          <div className="flex flex-col gap-5 border-b border-[#1F2E27] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#10E8A3]">
                Selected Architectures
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.15rem)] font-medium leading-[1.08] text-[#F4F6F5]">
                Ideas engineered into impact.
              </h2>
              <p className="mt-2 text-xs text-[#9BA8A2]">
                Reference demonstration builds. Verified production case studies can be published via /admin.
              </p>
            </div>

            <Link
              href="/work"
              className="inline-flex min-h-[44px] items-center self-start rounded-lg border border-[#1F2E27] bg-[#0B1410] px-5 py-2.5 text-sm font-medium text-[#F4F6F5] transition-colors hover:border-[#10E8A3]"
            >
              View all case studies
            </Link>
          </div>
        </RevealBlock>

        {/* Unified Editorial Flagship Switcher (Left Index + Right Interactive Dossier) */}
        <RevealBlock delay={0.08}>
          <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-xl border border-[#1F2E27] bg-[#0B1410] shadow-[inset_0_1px_0_rgba(244,246,245,0.05)] lg:grid-cols-12">
          {/* Left 4 Cols: Hairline Index List */}
          <div
            role="tablist"
            aria-label="Demonstration case study index"
            className="lg:col-span-4 flex flex-col divide-y divide-[#1F2E27] border-b border-[#1F2E27] lg:border-b-0 lg:border-r"
          >
            {displayProjects.map((project, idx) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(project.id)}
                  className={`flex flex-1 flex-col justify-between p-5 text-left transition-colors sm:p-6 ${
                    isSelected
                      ? "bg-[#111916] shadow-[inset_3px_0_0_#10E8A3]"
                      : "bg-transparent hover:bg-[#0D1713]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="tabular-nums font-mono text-xs text-[#10E8A3]">
                      0{idx + 1} · {project.category.split(" ")[0]}
                    </span>
                    <span className="text-[11px] text-[#9BA8A2]">
                      Demo
                    </span>
                  </div>

                  <div className="mt-3">
                    <h3 className="font-display text-lg font-medium leading-snug text-[#F4F6F5]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9BA8A2]">
                      {project.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 8 Cols: Active Showcase Plate + Engineering Architecture Breakdown */}
          <div role="tabpanel" className="lg:col-span-8 flex flex-col justify-between bg-[#050C09]">
            <ProjectMockup project={activeProject} />

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#10E8A3]">
                    {activeProject.category} · {activeProject.clientLabel}
                  </span>
                  <span className="text-xs text-[#9BA8A2]">
                    {activeProject.isDemonstration ? "Demonstration Reference" : "Verified Client Build"}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-medium text-[#F4F6F5] sm:text-3xl">
                  {activeProject.title}
                </h3>

                {/* Hairline 2-Column Challenge vs Technical Architecture */}
                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#1F2E27] pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-[#9BA8A2]">
                      Operational Challenge
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#C5D0CB]">
                      {activeProject.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#10E8A3]">
                      Engineered Solution
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#C5D0CB]">
                      {activeProject.technicalSolution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2E27] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#1F2E27] bg-[#0B1410] px-2.5 py-1 font-mono text-[11px] text-[#C5D0CB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/work/${activeProject.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
                >
                  <span>Inspect Case Study</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
