"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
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
        <div className="rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(17,23,21,0.04)] lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b border-[#E6ECE9] pb-3.5">
            <p className="text-xs font-medium text-[#111715]">Filter by category</p>
            {selectedCategories.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedCategories([])}
                className="min-h-[36px] text-xs font-medium text-[#046A49] hover:underline"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="mt-3.5 space-y-1.5">
            {categories.map((cat) => {
              const checked = selectedCategories.includes(cat);
              return (
                <label
                  key={cat}
                  className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors ${
                    checked
                      ? "bg-[#E6ECE9]/70 font-medium text-[#111715]"
                      : "text-[#4A5852] hover:bg-[#F4F6F5] hover:text-[#111715]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(cat)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? "border-[#046A49] bg-[#046A49] text-white"
                        : "border-[#7D8F87] bg-white"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
                  </span>
                  <span className="leading-snug">{cat}</span>
                </label>
              );
            })}
          </div>

          <p className="mt-5 border-t border-[#E6ECE9] pt-3.5 text-xs font-medium tabular-nums text-[#4A5852]">
            Showing {filtered.length} of {projects.length} case studies
          </p>
        </div>
      </aside>

      <div className="lg:col-span-9">
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center shadow-[0_1px_2px_rgba(17,23,21,0.04)]">
            <p className="font-display text-lg font-medium text-[#111715]">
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
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((project, idx) => (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)] transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(17,23,21,0.07)]"
              >
                <div>
                  <div className="bg-[#050C09]">
                    <ProjectMockup project={project} priority={idx < 2} hideCaption />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                      <span className="text-[#046A49]">{project.category}</span>
                      <span className="text-[#4A5852]">
                        {project.isDemonstration ? "Reference Build" : "Client Delivery"}
                      </span>
                    </div>
                    <h2 className="mt-2.5 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-[#111715]">
                      <Link
                        href={`/work/${project.slug}`}
                        className="transition-colors hover:text-[#046A49]"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECE9] px-6 py-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center rounded-lg bg-[#050C09] px-4 py-2 text-xs font-medium text-[#F4F6F5] transition-colors hover:bg-[#046A49]"
                  >
                    Read case study
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[#111715] underline decoration-[#C5D0CB] underline-offset-4 transition-colors hover:text-[#046A49] hover:decoration-[#046A49]"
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
