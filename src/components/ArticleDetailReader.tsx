"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
} from "lucide-react";
import type { ArticleItem } from "@/lib/types";
import { gsap, ScrollTrigger, prefersReducedMotion, useGSAP } from "@/lib/gsap";

interface ArticleDetailReaderProps {
  article: ArticleItem;
  relatedArticles: ArticleItem[];
}

function slugifyHeading(index: number, heading: string): string {
  const clean = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `chapter-${String(index + 1).padStart(2, "0")}-${clean}`;
}

export function ArticleDetailReader({
  article,
  relatedArticles,
}: ArticleDetailReaderProps) {
  const readerRootRef = useRef<HTMLDivElement>(null);
  const monographRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const tocItems = useMemo(() => {
    const items = article.sections.map((section, idx) => ({
      id: slugifyHeading(idx, section.heading),
      number: String(idx + 1).padStart(2, "0"),
      label: section.heading,
    }));

    if (article.implementationChecklist && article.implementationChecklist.length > 0) {
      items.push({
        id: "implementation-readiness-checklist",
        number: String(items.length + 1).padStart(2, "0"),
        label: "Implementation Readiness Checklist",
      });
    }

    return items;
  }, [article.sections, article.implementationChecklist]);

  const [activeId, setActiveId] = useState<string>(tocItems[0]?.id ?? "");
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (tocItems.length === 0) return;

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visible.length > 0 && visible[0].target.id) {
        setActiveId(visible[0].target.id);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: "-112px 0px -62% 0px",
      threshold: [0, 0.25],
    });

    tocItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [tocItems]);

  useEffect(() => {
    if (!mobileTocOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileTocOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileTocOpen]);

  useGSAP(
    () => {
      const monograph = monographRef.current;
      const bar = progressBarRef.current;
      if (!monograph || !bar) return;

      if (prefersReducedMotion()) {
        gsap.set(bar, { scaleX: 1 });
        return;
      }

      gsap.set(bar, { scaleX: 0.06, transformOrigin: "left center" });

      ScrollTrigger.create({
        trigger: monograph,
        start: "top 110px",
        end: "bottom 75%",
        scrub: 0.15,
        onUpdate: (self) => {
          const clamped = Math.max(0.06, Math.min(1, self.progress));
          gsap.set(bar, { scaleX: clamped });
        },
      });

      const chapters = gsap.utils.toArray<HTMLElement>("[data-article-chapter]", readerRootRef.current);
      chapters.forEach((chapter) => {
        if (chapter.getBoundingClientRect().top <= window.innerHeight * 0.94) return;
        gsap.from(chapter, {
          y: 12,
          opacity: 0.3,
          duration: 0.42,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: chapter,
            start: "top 94%",
            once: true,
          },
        });
      });

      const relatedCards = gsap.utils.toArray<HTMLElement>("[data-related-note]", readerRootRef.current);
      if (relatedCards.length > 0) {
        const firstCard = relatedCards[0];
        if (firstCard.getBoundingClientRect().top > window.innerHeight * 0.95) {
          gsap.from(relatedCards, {
            y: 14,
            opacity: 0.25,
            duration: 0.42,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: firstCard,
              start: "top 94%",
              once: true,
            },
          });
        }
      }
    },
    { scope: readerRootRef, dependencies: [article.slug] }
  );

  const handleJump = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    setActiveId(targetId);
    setMobileTocOpen(false);
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleCopyCode = async (codeId: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCodeId(codeId);
      window.setTimeout(() => {
        setCopiedCodeId((prev) => (prev === codeId ? null : prev));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; fail gracefully without crashing UI.
    }
  };

  const activeIndex = Math.max(
    0,
    tocItems.findIndex((item) => item.id === activeId)
  );
  const completedChecks = Object.values(checkedItems).filter(Boolean).length;
  const totalChecks = article.implementationChecklist?.length ?? 0;

  return (
    <div ref={readerRootRef}>
      {/* Band 1: Soft Alabaster 12-Column Engineering Dossier */}
      <article className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-10 text-[#111715] sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Mobile Section Index Accordion (< lg) */}
          {tocItems.length > 0 && (
            <div className="mb-6 lg:hidden">
              <div className="rounded-xl border border-[#D3DDD8] bg-white">
                <button
                  type="button"
                  aria-expanded={mobileTocOpen}
                  aria-controls="mobile-article-toc"
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-[#111715]"
                >
                  <span>
                    On this page ({String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(tocItems.length).padStart(2, "0")}):{" "}
                    <span className="text-[#046A49]">
                      {tocItems[activeIndex]?.label ?? tocItems[0]?.label}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#4A5852] transition-transform duration-200 ${
                      mobileTocOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileTocOpen && (
                  <nav
                    id="mobile-article-toc"
                    aria-label="Article sections"
                    className="border-t border-[#E6ECE9] px-3 py-2"
                  >
                    <ul className="space-y-1">
                      {tocItems.map((item) => {
                        const isCurrent = item.id === activeId;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => handleJump(item.id)}
                              className={`flex min-h-[44px] w-full items-baseline gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                                isCurrent
                                  ? "bg-[#EDF2EF] font-semibold text-[#111715]"
                                  : "text-[#4A5852] hover:bg-[#F4F6F5] hover:text-[#111715]"
                              }`}
                            >
                              <span className="font-mono text-xs font-semibold tabular-nums text-[#046A49]">
                                {item.number}
                              </span>
                              <span>{item.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Desktop Sticky Navigation & CTA Rail (compact height fits 1280x800 and 1440x900 without clipping) */}
            <aside className="hidden space-y-5 lg:sticky lg:top-24 lg:col-span-4 lg:block">
              <nav
                aria-label="Article chapters"
                className="rounded-2xl border border-[#D3DDD8] bg-white p-5 shadow-[0_1px_2px_rgba(17,23,21,0.04)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-medium text-[#111715]">
                    Article Structure
                  </p>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#046A49]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(tocItems.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Scroll-scrubbed reading progress hairline */}
                <div
                  className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-[#E6ECE9]"
                  aria-hidden="true"
                >
                  <div
                    ref={progressBarRef}
                    className="h-full w-full bg-[#046A49] will-change-transform"
                  />
                </div>

                <ul className="mt-3.5 space-y-0.5">
                  {tocItems.map((item) => {
                    const isCurrent = item.id === activeId;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleJump(item.id)}
                          aria-current={isCurrent ? "location" : undefined}
                          className={`flex min-h-[44px] w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                            isCurrent
                              ? "bg-[#EDF2EF] font-semibold text-[#111715]"
                              : "text-[#35423D] hover:bg-[#F4F6F5] hover:text-[#111715]"
                          }`}
                        >
                          <span
                            className={`mt-0.5 font-mono text-xs tabular-nums ${
                              isCurrent ? "font-semibold text-[#046A49]" : "text-[#35423D]"
                            }`}
                          >
                            {item.number}
                          </span>
                          <span className="leading-snug">{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-5 text-[#F4F6F5]">
                <p className="text-xs font-medium text-[#10E8A3]">Architecture Consultation</p>
                <h2 className="mt-1.5 font-display text-lg font-medium tracking-[-0.015em] text-[#F4F6F5]">
                  Need this pattern in production?
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9BA8A2]">
                  Review system boundaries and rollout plans with a SpaceOn engineering lead.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    href="/contact#inquiry-form"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#10E8A3] px-4 py-2.5 text-sm font-semibold text-[#050C09] transition-transform duration-150 hover:bg-[#34F5B6] active:scale-[0.985]"
                  >
                    <span>Discuss This Architecture</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                  {article.relatedPractice && (
                    <Link
                      href={article.relatedPractice.href}
                      className="inline-flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-[#2B4036] px-4 py-2 text-xs font-medium text-[#C5D0CB] transition-colors hover:border-[#10E8A3] hover:text-[#F4F6F5]"
                    >
                      <span>{article.relatedPractice.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </aside>

            {/* Primary Technical Monograph Paper */}
            <div ref={monographRef} className="lg:col-span-8">
              <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6 shadow-[0_1px_2px_rgba(17,23,21,0.04)] sm:p-10 lg:p-12">
                {/* Executive Architecture Context & Key Takeaways */}
                {(article.architectureSummary ||
                  (article.keyTakeaways && article.keyTakeaways.length > 0)) && (
                  <div className="mb-10 space-y-5">
                    {article.architectureSummary && (
                      <section
                        aria-labelledby="executive-context-heading"
                        className="rounded-xl bg-[#EDF2EF] p-6"
                      >
                        <h2
                          id="executive-context-heading"
                          className="font-mono text-xs font-semibold tracking-wide text-[#046A49] uppercase"
                        >
                          Architecture Overview
                        </h2>
                        <p className="mt-2.5 max-w-[38rem] text-base leading-[1.72] text-[#111715]">
                          {article.architectureSummary}
                        </p>
                      </section>
                    )}

                    {article.keyTakeaways && article.keyTakeaways.length > 0 && (
                      <section
                        aria-labelledby="key-takeaways-heading"
                        className="rounded-xl border border-[#E6ECE9] bg-[#F4F6F5] p-6"
                      >
                        <h2
                          id="key-takeaways-heading"
                          className="font-display text-sm font-semibold text-[#046A49]"
                        >
                          Key Engineering Takeaways
                        </h2>
                        <ol className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                          {article.keyTakeaways.map((takeaway, idx) => (
                            <li
                              key={idx}
                              className="border-t border-[#D3DDD8] pt-3 text-sm leading-relaxed text-[#283530]"
                            >
                              <span className="mb-1 block font-mono text-xs font-semibold tabular-nums text-[#046A49]">
                                0{idx + 1}
                              </span>
                              <span>{takeaway}</span>
                            </li>
                          ))}
                        </ol>
                      </section>
                    )}
                  </div>
                )}

                {/* Chapters */}
                <div className="divide-y divide-[#E6ECE9]">
                  {article.sections.map((section, idx) => {
                    const secId = slugifyHeading(idx, section.heading);
                    const chapterNum = String(idx + 1).padStart(2, "0");
                    const codeId = `${secId}-code`;
                    const isCopied = copiedCodeId === codeId;

                    return (
                      <section
                        key={section.heading}
                        id={secId}
                        data-article-chapter
                        className="scroll-mt-28 py-10 first:pt-0 last:pb-0"
                      >
                        <div className="flex flex-wrap items-baseline gap-3">
                          <span className="font-mono text-xs font-semibold tabular-nums text-[#046A49]">
                            Chapter {chapterNum}
                          </span>
                        </div>
                        <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#111715] sm:text-[1.7rem]">
                          {section.heading}
                        </h2>
                        {section.summary && (
                          <p className="mt-2 max-w-[38rem] text-sm leading-relaxed text-[#4A5852]">
                            {section.summary}
                          </p>
                        )}

                        <div className="mt-5 max-w-[38rem] space-y-4">
                          {section.paragraphs.map((paragraph, pIdx) => (
                            <p
                              key={pIdx}
                              className="text-base leading-[1.75] text-[#283530]"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>

                        {section.bullets && section.bullets.length > 0 && (
                          <ul className="mt-6 space-y-3 rounded-xl border border-[#E6ECE9] bg-[#F4F6F5] p-5 text-sm leading-relaxed text-[#283530]">
                            {section.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#046A49]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.callout && (
                          <aside className="mt-6 rounded-xl bg-[#EDF2EF] p-5">
                            <p className="font-display text-sm font-semibold text-[#046A49]">
                              {section.callout.title}
                            </p>
                            <p className="mt-1.5 max-w-[38rem] text-sm leading-relaxed text-[#283530]">
                              {section.callout.body}
                            </p>
                          </aside>
                        )}

                        {section.codeBlock && (
                          <div className="mt-6 overflow-hidden rounded-xl border border-[#1F2E27] bg-[#050C09]">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2E27] bg-[#0B1410] px-4 py-2.5">
                              <span className="font-mono text-xs text-[#C5D0CB]">
                                {section.codeBlock.title}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyCode(codeId, section.codeBlock!.code)
                                }
                                aria-label={`Copy ${section.codeBlock.title}`}
                                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#2B4036] bg-[#111916] px-3 py-1.5 text-xs font-medium text-[#F4F6F5] transition-colors hover:border-[#10E8A3] hover:text-[#10E8A3]"
                              >
                                {isCopied ? (
                                  <>
                                    <Check
                                      className="h-3.5 w-3.5 text-[#10E8A3]"
                                      aria-hidden="true"
                                    />
                                    <span className="text-[#10E8A3]">Copied snippet</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#E3ECE8] sm:p-5 sm:text-[13px]">
                              <code>{section.codeBlock.code}</code>
                            </pre>
                          </div>
                        )}

                        {section.comparisonTable && (
                          <div className="mt-6 overflow-x-auto rounded-xl border border-[#D3DDD8]">
                            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                              <caption className="border-b border-[#E6ECE9] bg-[#F4F6F5] px-4 py-2.5 text-left text-xs font-medium text-[#4A5852]">
                                {section.comparisonTable.caption}
                              </caption>
                              <thead className="border-b border-[#D3DDD8] bg-[#F4F6F5] text-xs font-semibold text-[#111715]">
                                <tr>
                                  {section.comparisonTable.columns.map((col) => (
                                    <th key={col} scope="col" className="px-4 py-3">
                                      {col}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E6ECE9] bg-white">
                                {section.comparisonTable.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    <th
                                      scope="row"
                                      className="px-4 py-3.5 align-top font-medium text-[#111715]"
                                    >
                                      {row[0]}
                                    </th>
                                    <td className="px-4 py-3.5 align-top leading-relaxed text-[#283530]">
                                      {row[1]}
                                    </td>
                                    <td className="px-4 py-3.5 align-top leading-relaxed text-[#4A5852]">
                                      {row[2]}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </section>
                    );
                  })}

                  {/* Pre-Ship Engineering Checklist */}
                  {article.implementationChecklist &&
                    article.implementationChecklist.length > 0 && (
                      <section
                        id="implementation-readiness-checklist"
                        data-article-chapter
                        className="scroll-mt-28 py-10 last:pb-0"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-mono text-xs font-semibold tabular-nums text-[#046A49]">
                              Chapter {String(article.sections.length + 1).padStart(2, "0")}
                            </span>
                            <h2 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.02em] text-[#111715]">
                              Implementation Readiness Checklist
                            </h2>
                          </div>
                          <span className="rounded-md bg-[#EDF2EF] px-2.5 py-1 font-mono text-xs font-medium tabular-nums text-[#046A49]">
                            {completedChecks} of {totalChecks} verified
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-[#4A5852]">
                          Use this engineering gate before promoting architecture changes to
                          production traffic.
                        </p>
                        <ul className="mt-5 divide-y divide-[#E6ECE9] rounded-xl border border-[#D3DDD8] bg-[#F4F6F5]">
                          {article.implementationChecklist.map((item, idx) => {
                            const isChecked = Boolean(checkedItems[idx]);
                            return (
                              <li key={idx}>
                                <label className="flex min-h-[48px] items-start gap-3.5 px-4 py-3.5 text-sm leading-relaxed text-[#111715] transition-colors hover:bg-[#EDF2EF]/60">
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() =>
                                      setCheckedItems((prev) => ({
                                        ...prev,
                                        [idx]: !prev[idx],
                                      }))
                                    }
                                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#9BA8A2] accent-[#046A49]"
                                  />
                                  <span
                                    className={
                                      isChecked ? "text-[#4A5852] line-through" : "text-[#111715]"
                                    }
                                  >
                                    {item}
                                  </span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      </section>
                    )}
                </div>

                {/* Monograph Footer & Actions */}
                <div className="mt-12 flex flex-col gap-6 border-t border-[#E6ECE9] pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#4A5852]">
                    <div>
                      <p className="font-medium text-[#111715]">{article.authorName}</p>
                      <p className="text-xs">{article.authorRole}</p>
                    </div>
                    <p className="font-mono text-xs font-medium tabular-nums text-[#046A49]">
                      Published {article.publishedAt}
                    </p>
                  </div>

                  <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Link
                      href="/insights"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D3DDD8] bg-[#F4F6F5] px-4 py-2.5 text-sm font-medium text-[#111715] transition-colors hover:border-[#046A49] hover:text-[#046A49] sm:justify-start"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back to Insights</span>
                    </Link>

                    <Link
                      href="/contact#inquiry-form"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#046A49] px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:bg-[#058259] active:scale-[0.985]"
                    >
                      <span>Discuss This Architecture</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Band 2: Void Obsidian Related Technical Notes Shelf */}
      {relatedArticles.length > 0 && (
        <section className="border-b border-[#1F2E27] bg-[#050C09] py-14 text-[#F4F6F5] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1F2E27] pb-6">
              <div>
                <p className="text-xs font-medium text-[#10E8A3]">Continue Reading</p>
                <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F6F5] sm:text-3xl">
                  Related Technical Notes
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#C5D0CB] transition-colors hover:text-[#10E8A3]"
              >
                <span>All Engineering Notes</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedArticles.map((note) => (
                <Link
                  key={note.id}
                  href={`/insights/${note.slug}`}
                  data-related-note
                  className="group flex flex-col justify-between rounded-2xl border border-[#1F2E27] bg-[#0B1410] p-6 transition-colors hover:border-[#10E8A3]/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#10E8A3]">{note.category}</span>
                      <span className="tabular-nums text-[#9BA8A2]">{note.readingTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-medium leading-snug tracking-[-0.015em] text-[#F4F6F5] transition-colors group-hover:text-[#10E8A3]">
                      {note.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#9BA8A2]">
                      {note.excerpt}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F6F5] transition-colors group-hover:text-[#10E8A3]">
                    <span>Read technical note</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
