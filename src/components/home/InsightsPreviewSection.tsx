"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ArticleItem } from "@/lib/types";
import { RevealBlock } from "../MotionPrimitives";

interface InsightsPreviewSectionProps {
  articles: ArticleItem[];
}

export function InsightsPreviewSection({ articles }: InsightsPreviewSectionProps) {
  const [pageIndex, setPageIndex] = useState(0);

  if (articles.length === 0) return null;

  const totalPages = Math.max(1, Math.ceil(articles.length / 4));
  const rotatedArticles = [
    ...articles.slice((pageIndex * 2) % articles.length),
    ...articles.slice(0, (pageIndex * 2) % articles.length),
  ];

  const featured = rotatedArticles[0];
  const secondary = rotatedArticles.slice(1, 4);

  const prevPage = () => setPageIndex((p) => (p === 0 ? totalPages - 1 : p - 1));
  const nextPage = () => setPageIndex((p) => (p + 1) % totalPages);

  return (
    <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col gap-5 border-b border-[#D3DDD8] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-medium text-[#046A49]">
                Engineering Journal
              </span>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.08] text-[#111715]">
                Technical notes &amp; field articles.
              </h2>
            </div>

            <Link
              href="/insights"
              className="inline-flex min-h-[44px] items-center self-start rounded-lg border border-[#D3DDD8] bg-white px-5 py-2.5 text-sm font-medium text-[#111715] transition-colors hover:border-[#046A49]"
            >
              Browse all articles
            </Link>
          </div>
        </RevealBlock>

        {/* Unified Asymmetric Editorial Grid (One Feature Photo + Swiss Typography Directory) */}
        <RevealBlock delay={0.08}>
          <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-xl border border-[#D3DDD8] bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)] lg:grid-cols-12">
          {/* Left 6 Cols: Lead Essay */}
          <article className="group lg:col-span-6 flex flex-col justify-between border-b border-[#D3DDD8] bg-[#E6ECE9] lg:border-b-0 lg:border-r">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#D3DDD8]">
              <Image
                src="/images/case-knowledge.jpg"
                alt={featured.title}
                width={1344}
                height={756}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#046A49]">
                    {featured.category}
                  </span>
                  <span className="tabular-nums font-mono text-[11px] text-[#4A5852]">
                    {featured.publishedAt} · {featured.readingTime}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-medium leading-snug text-[#111715]">
                  <Link href={`/insights/${featured.slug}`} className="hover:text-[#046A49]">
                    {featured.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5852]">
                  {featured.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#D3DDD8] pt-4 text-xs text-[#4A5852]">
                <span>By {featured.authorName}</span>
                <Link
                  href={`/insights/${featured.slug}`}
                  className="inline-flex min-h-[44px] items-center font-semibold text-[#046A49] underline decoration-[#D3DDD8] underline-offset-4 hover:decoration-[#046A49]"
                >
                  Read article
                </Link>
              </div>
            </div>
          </article>

          {/* Right 6 Cols: Crisp 3-Entry Swiss Typography Index */}
          <div className="lg:col-span-6 flex flex-col divide-y divide-[#D3DDD8] bg-white">
            {secondary.map((article, idx) => (
              <article
                key={article.id}
                className="flex flex-1 flex-col justify-between p-6 transition-all duration-200 hover:bg-[#F4F6F5] hover:shadow-[inset_3px_0_0_#046A49] sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="tabular-nums text-xs font-semibold text-[#046A49]">
                      0{idx + 2} · {article.category}
                    </span>
                    <span className="tabular-nums font-mono text-[11px] text-[#4A5852]">
                      {article.publishedAt} · {article.readingTime}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-medium leading-snug text-[#111715]">
                    <Link href={`/insights/${article.slug}`} className="hover:text-[#046A49]">
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4A5852]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-2 text-xs text-[#4A5852]">
                  <span>{article.authorName}</span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex min-h-[44px] items-center font-semibold text-[#046A49] underline decoration-[#D3DDD8] underline-offset-4 hover:decoration-[#046A49]"
                  >
                    Read article
                  </Link>
                </div>
              </article>
            ))}
          </div>
          </div>
        </RevealBlock>

        {/* Indicator Dots + Prev/Next Controls */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-1" role="tablist" aria-label="Article page indicators">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === pageIndex}
                aria-label={`Show article set ${idx + 1}`}
                onClick={() => setPageIndex(idx)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full transition-all ${
                    idx === pageIndex ? "w-7 bg-[#046A49]" : "w-2 bg-[#C4D1CB] hover:bg-[#4A5852]"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous articles"
              onClick={prevPage}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#D3DDD8] bg-white text-[#111715] transition-colors hover:border-[#046A49]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next articles"
              onClick={nextPage}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#D3DDD8] bg-white text-[#111715] transition-colors hover:border-[#046A49]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
