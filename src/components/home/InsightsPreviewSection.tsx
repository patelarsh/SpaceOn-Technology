import React from "react";
import Link from "next/link";
import type { ArticleItem } from "@/lib/types";
import { RevealBlock } from "../MotionPrimitives";

interface InsightsPreviewSectionProps {
  articles: ArticleItem[];
}

export function InsightsPreviewSection({ articles }: InsightsPreviewSectionProps) {
  if (articles.length === 0) return null;

  const featured = articles[0];
  const secondary = articles.slice(1, 5);
  const openingSection = featured.sections?.[0];

  return (
    <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#046A49]">
                Engineering Journal
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.08] text-[#111715]">
                Technical notes &amp; field articles.
              </h2>
            </div>

            <Link
              href="/insights"
              className="inline-flex min-h-[44px] items-center self-start text-sm font-medium text-[#111715] underline decoration-[#C5D0CB] underline-offset-4 transition-colors hover:text-[#046A49] hover:decoration-[#046A49]"
            >
              Browse all {articles.length} articles
            </Link>
          </div>
        </RevealBlock>

        {/* Dual-Surface Editorial Spread: Obsidian Lead Monograph + Clean White Article Index */}
        <RevealBlock delay={0.08}>
          <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#D3DDD8] bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)] lg:grid-cols-12">
            {/* Left 5 Cols: Obsidian Featured Field Note with Real Opening Technical Excerpt */}
            <article className="flex flex-col justify-between bg-[#050C09] p-6 text-[#F4F6F5] sm:p-8 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#1F2E27] pb-4">
                  <span className="text-xs font-medium text-[#10E8A3]">
                    01 · {featured.category}
                  </span>
                  <span className="whitespace-nowrap tabular-nums font-mono text-[11px] text-[#9BA8A2]">
                    {featured.publishedAt} · {featured.readingTime}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-medium leading-snug text-[#F4F6F5] sm:text-[1.75rem]">
                  <Link
                    href={`/insights/${featured.slug}`}
                    className="transition-colors hover:text-[#10E8A3]"
                  >
                    {featured.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#C5D0CB]">
                  {featured.excerpt}
                </p>

                {openingSection && (
                  <div className="mt-6 border-t border-[#1F2E27] pt-5">
                    <p className="font-display text-sm font-medium text-[#F4F6F5]">
                      {openingSection.heading}
                    </p>
                    <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-[#9BA8A2] sm:text-sm">
                      {openingSection.paragraphs[0]}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2E27] pt-6">
                <span className="text-xs text-[#9BA8A2]">
                  {featured.authorRole || featured.authorName}
                </span>
                <Link
                  href={`/insights/${featured.slug}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
                >
                  Read field note
                </Link>
              </div>
            </article>

            {/* Right 7 Cols: Open Hairline-Divided Essay Directory (Zero Left-Stripe / Zero Card Repetition) */}
            <div className="flex flex-col divide-y divide-[#D3DDD8] bg-white lg:col-span-7">
              {secondary.map((article, idx) => (
                <Link
                  key={article.id}
                  href={`/insights/${article.slug}`}
                  className="group flex flex-1 flex-col justify-between p-5 transition-colors duration-200 hover:bg-[#F4F6F5] sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <span className="tabular-nums text-xs font-semibold text-[#046A49]">
                        0{idx + 2} · {article.category}
                      </span>
                      <span className="whitespace-nowrap tabular-nums font-mono text-[11px] text-[#4A5852]">
                        {article.publishedAt} · {article.readingTime}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-medium leading-snug text-[#111715] transition-colors group-hover:text-[#046A49] sm:text-xl">
                      {article.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#4A5852]">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
