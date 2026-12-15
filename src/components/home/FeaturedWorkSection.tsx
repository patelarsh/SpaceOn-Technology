"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectItem } from "@/lib/types";
import { RevealBlock } from "../MotionPrimitives";
import { ProjectMockup } from "./ProjectMockup";

interface FeaturedWorkSectionProps {
  projects: ProjectItem[];
}

export function FeaturedWorkSection({ projects }: FeaturedWorkSectionProps) {
  const displayProjects = projects.slice(0, 4);
  const [activeId, setActiveId] = useState(displayProjects[0]?.id ?? "");
  const prefersReduced = useReducedMotion() ?? false;

  const activeIndex = Math.max(
    0,
    displayProjects.findIndex((p) => p.id === activeId)
  );
  const activeProject = displayProjects[activeIndex] ?? displayProjects[0];

  if (!activeProject) return null;

  return (
    <section className="border-b border-[#1F2E27] bg-[#050C09] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <RevealBlock>
          <div className="flex flex-col gap-5 border-b border-[#1F2E27] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#10E8A3]">
                Selected Architectures
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.15rem)] font-medium leading-[1.08] text-[#F4F6F5]">
                Ideas engineered into impact.
              </h2>
              <p className="mt-2.5 text-sm text-[#9BA8A2]">
                Reference production architectures across AI pipelines, multi-tenant SaaS, and field software.
              </p>
            </div>

            <Link
              href="/work"
              className="inline-flex min-h-[44px] items-center self-start rounded-lg border border-[#1F2E27] bg-[#0B1410] px-5 py-2.5 text-sm font-medium text-[#F4F6F5] transition-colors hover:border-[#10E8A3]/60"
            >
              All case studies
            </Link>
          </div>
        </RevealBlock>

        {/* Featured Asymmetric Case Study Stage */}
        <RevealBlock delay={0.08}>
          <motion.div
            key={activeProject.id}
            role="tabpanel"
            initial={prefersReduced ? false : { opacity: 0.72 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22 }}
            className="mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#1F2E27] bg-[#0B1410] lg:grid-cols-12"
          >
            {/* Left 7 Cols: Edge-to-Edge Plate */}
            <div className="border-b border-[#1F2E27] lg:col-span-7 lg:border-r lg:border-b-0">
              <ProjectMockup project={activeProject} variant="featured" />
            </div>

            {/* Right 5 Cols: Focused Architecture Brief */}
            <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="tabular-nums font-mono text-xs font-medium text-[#10E8A3]">
                    0{activeIndex + 1} · {activeProject.category}
                  </span>
                  <span className="text-xs text-[#9BA8A2]">
                    {activeProject.isDemonstration ? "Reference Architecture" : activeProject.clientLabel}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-medium leading-[1.18] text-[#F4F6F5] sm:text-2xl">
                  {activeProject.title}
                </h3>

                <div className="mt-4 space-y-3 border-t border-[#1F2E27] pt-4">
                  <div>
                    <p className="text-xs font-medium text-[#9BA8A2]">
                      Operational Challenge
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#C5D0CB] sm:text-sm">
                      {activeProject.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#10E8A3]">
                      Engineered Architecture
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#C5D0CB] sm:text-sm">
                      {activeProject.technicalSolution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2E27] pt-4">
                <span className="text-xs text-[#9BA8A2]">
                  {activeProject.techStack.slice(0, 4).join(" · ")}
                </span>

                <Link
                  href={`/work/${activeProject.slug}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
                >
                  Inspect case study
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Bottom 2x2 (Mobile/Tablet) -> 4-Column (Desktop) Architectural Selector */}
          <div
            role="tablist"
            aria-label="Reference architectural case studies"
            className="mt-3.5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4"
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
                  className={`group flex min-h-[76px] flex-col justify-between rounded-xl border p-3.5 text-left transition-[transform,border-color] duration-200 sm:p-4 ${
                    isSelected
                      ? "border-[#F4F6F5] bg-[#F4F6F5] text-[#111715]"
                      : "border-[#1F2E27] bg-[#0B1410] text-[#F4F6F5] hover:-translate-y-0.5 hover:border-[#2B4036] hover:bg-[#101A15]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`tabular-nums font-mono text-[11px] font-semibold sm:text-xs ${
                        isSelected ? "text-[#046A49]" : "text-[#10E8A3]"
                      }`}
                    >
                      0{idx + 1} · {project.category.split(" ")[0]}
                    </span>
                    <span
                      className={`hidden text-[11px] font-medium sm:inline ${
                        isSelected ? "text-[#4A5852]" : "text-[#9BA8A2]"
                      }`}
                    >
                      {project.isDemonstration ? "Reference" : "Verified"}
                    </span>
                  </div>

                  <div className="mt-2 sm:mt-3">
                    <h4
                      className={`font-display text-xs font-medium leading-snug sm:text-base ${
                        isSelected ? "text-[#111715]" : "text-[#F4F6F5]"
                      }`}
                    >
                      {project.title}
                    </h4>
                    <p
                      className={`mt-1.5 hidden line-clamp-2 text-xs leading-relaxed sm:block ${
                        isSelected ? "text-[#4A5852]" : "text-[#9BA8A2]"
                      }`}
                    >
                      {project.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
