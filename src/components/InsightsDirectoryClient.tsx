"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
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
      <div className="mb-10 flex flex-col gap-4 border-b border-[#1F2E27] pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter articles by topic" className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[44px] rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? "border-[#10E8A3] bg-[#111916] text-[#F4F6F5]"
                  : "border-[#1F2E27] bg-transparent text-[#9BA8A2] hover:text-[#F4F6F5]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="insights-search" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9BA8A2]"
            aria-hidden="true"
          />
          <input
            id="insights-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] pl-10 pr-3.5 text-sm text-[#F4F6F5] placeholder:text-[#9BA8A2]/60 focus:border-[#10E8A3]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#1F2E27] bg-[#050C09] p-8 text-center">
          <p className="font-display text-lg font-semibold text-[#F4F6F5]">
            No articles match your filter.
          </p>
          <p className="mt-2 text-sm text-[#9BA8A2]">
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
              className="flex flex-col justify-between rounded-xl border border-[#1F2E27] bg-[#050C09] p-6 transition-colors hover:border-[#10E8A3]/55"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9BA8A2]">
                  <span className="font-mono text-[#10E8A3]">{article.category}</span>
                  <span>{article.readingTime}</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-medium leading-snug text-[#F4F6F5]">
                  <Link href={`/insights/${article.slug}`} className="hover:text-[#10E8A3]">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9BA8A2]">{article.excerpt}</p>
              </div>

              <div className="mt-6 border-t border-[#1F2E27] pt-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-[#F4F6F5]">{article.authorName}</p>
                  <p className="text-[11px] text-[#9BA8A2]">{article.publishedAt}</p>
                </div>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs font-medium text-[#10E8A3] hover:underline"
                >
                  <span>Read article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
