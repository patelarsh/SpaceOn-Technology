import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cms = await readCMSData();
  const article = cms.articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await readCMSData();
  const article = cms.articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: cms.settings.companyName,
    },
  };

  return (
    <>
      <PageHeader
        eyebrow={`${article.category} · ${article.readingTime}`}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: article.category },
        ]}
      />

      <article className="scroll-mt-24 border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(17,23,21,0.04)] sm:p-10 lg:p-12">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E6ECE9] pb-6 text-sm text-[#4A5852]">
              <div>
                <p className="font-medium text-[#111715]">{article.authorName}</p>
                <p className="text-xs">{article.authorRole}</p>
              </div>
              <p className="tabular-nums text-xs font-medium text-[#046A49]">
                Published {article.publishedAt}
              </p>
            </div>

            <div className="space-y-10">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#111715]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-base leading-[1.72] text-[#35423D]">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-stretch gap-3 border-t border-[#E6ECE9] pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/insights"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D3DDD8] bg-[#F4F6F5] px-4 py-2.5 text-sm font-medium text-[#111715] transition-colors hover:border-[#046A49] hover:text-[#046A49] sm:justify-start"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Insights</span>
              </Link>

              <Link
                href="/contact#inquiry-form"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6]"
              >
                Discuss This Architecture
              </Link>
            </div>
          </div>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </>
  );
}
