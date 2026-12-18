"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { ArticleItem } from "@/lib/types";

interface InsightsDirectoryClientProps {
  articles: ArticleItem[];
}

export function InsightsDirectoryClient({ articles }: InsightsDirectoryClientProps) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = articles.filter((article) => {
    const matchesCat = selectedCategory === "All" || article.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 border-b border-[#D3DDD8] pb-6 xl:flex-row xl:items-center xl:justify-between xl:gap-3">
        <div role="tablist" aria-label="Filter articles by topic" className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[44px] whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-[#050C09] text-[#F4F6F5]"
                  : "border border-[#D3DDD8] bg-white text-[#4A5852] hover:border-[#046A49] hover:text-[#111715]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full xl:w-52 xl:shrink-0">
          <label htmlFor="insights-search" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A5852]"
            aria-hidden="true"
          />
          <input
            id="insights-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="min-h-[44px] w-full rounded-lg border border-[#D3DDD8] bg-white pl-10 pr-3.5 text-sm text-[#111715] placeholder:text-[#4A5852]/70 focus:border-[#046A49]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center shadow-[0_1px_2px_rgba(17,23,21,0.04)]">
          <p className="font-display text-lg font-medium text-[#111715]">
            No articles match your filter.
          </p>
          <p className="mt-2 text-sm text-[#4A5852]">
            Clear your search query or switch back to &ldquo;All&rdquo; categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-[#10E8A3] px-4 py-2 text-sm font-semibold text-[#050C09]"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(17,23,21,0.04)] transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(17,23,21,0.07)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#046A49]">{article.category}</span>
                  <span className="tabular-nums text-[#4A5852]">{article.readingTime}</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-[#111715]">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="transition-colors hover:text-[#046A49]"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5852]">{article.excerpt}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E6ECE9] pt-4">
                <div>
                  <p className="text-xs font-medium text-[#111715]">{article.authorName}</p>
                  <p className="tabular-nums text-[11px] text-[#4A5852]">{article.publishedAt}</p>
                </div>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex min-h-[44px] items-center text-xs font-medium text-[#111715] underline decoration-[#C5D0CB] underline-offset-4 transition-colors hover:text-[#046A49] hover:decoration-[#046A49]"
                >
                  Read note
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
