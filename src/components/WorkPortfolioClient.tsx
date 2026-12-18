"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/lib/types";
import { ProjectMockup } from "./home/ProjectMockup";

interface WorkPortfolioClientProps {
  projects: ProjectItem[];
}

export function WorkPortfolioClient({ projects }: WorkPortfolioClientProps) {
  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category))),
    [projects]
  );
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const filtered =
    selectedCategories.length === 0
      ? projects
      : projects.filter((p) => selectedCategories.includes(p.category));

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <div className="rounded-xl border border-[#1F2E27] bg-[#050C09] p-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b border-[#1F2E27] pb-3">
            <p className="text-xs font-medium text-[#F4F6F5]">
              Filter by category
            </p>
            {selectedCategories.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedCategories([])}
                className="text-xs font-medium text-[#10E8A3] hover:underline"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="mt-4 space-y-2">
            {categories.map((cat) => {
              const checked = selectedCategories.includes(cat);
              return (
                <label
                  key={cat}
                  className="flex min-h-[44px] items-center gap-3 rounded-lg px-2 py-1.5 text-sm text-[#9BA8A2] hover:bg-white/5 hover:text-[#F4F6F5]"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(cat)}
                    className="h-4 w-4 rounded border-[#1F2E27] bg-[#0B1410] accent-[#10E8A3]"
                  />
                  <span>{cat}</span>
                </label>
              );
            })}
          </div>

          <p className="mt-5 border-t border-[#1F2E27] pt-3 font-mono text-[11px] text-[#9BA8A2]">
            Showing {filtered.length} of {projects.length} case studies
          </p>
        </div>
      </aside>

      <div className="lg:col-span-9">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#1F2E27] bg-[#050C09] p-8 text-center">
            <p className="font-display text-lg font-semibold text-[#F4F6F5]">
              No projects match these filters.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategories([])}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-[#10E8A3] px-4 py-2 text-sm font-semibold text-[#050C09]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#1F2E27] bg-[#111916] transition-colors hover:border-[#10E8A3]/60"
              >
                <div>
                  <div className="p-3 pb-0">
                    <ProjectMockup project={project} />
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.isDemonstration && (
                        <span className="rounded border border-[#1F2E27] bg-[#050C09] px-2 py-0.5 font-mono text-[10px] uppercase text-[#9BA8A2]">
                          Demonstration
                        </span>
                      )}
                      <span className="rounded border border-[#10E8A3]/30 bg-[#10E8A3]/10 px-2 py-0.5 font-mono text-[10px] uppercase text-[#10E8A3]">
                        {project.category}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-medium text-[#F4F6F5]">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#9BA8A2]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1F2E27] px-5 py-3.5">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[#10E8A3] hover:underline"
                  >
                    <span>Read case study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#2B4036] bg-[#050C09] px-3 py-1.5 text-xs font-medium text-[#F4F6F5] transition-colors hover:border-[#10E8A3] hover:text-[#10E8A3]"
                    >
                      <span>Visit site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
