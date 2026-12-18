import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readCMSData } from "@/lib/cms";
import { PageHeader } from "@/components/PageHeader";
import { ArticleDetailReader } from "@/components/ArticleDetailReader";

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

  const relatedArticles = cms.articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const chapterCount =
    article.sections.length +
    (article.implementationChecklist && article.implementationChecklist.length > 0 ? 1 : 0);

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

      {/* Editorial Specification Strip continuing the Void Obsidian monograph header */}
      <div className="border-b border-[#1F2E27] bg-[#050C09] py-4 text-[#C5D0CB]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            <span>
              <span className="text-[#9BA8A2]">Author: </span>
              <span className="font-medium text-[#F4F6F5]">{article.authorName}</span>
            </span>
            <span>
              <span className="text-[#9BA8A2]">Practice: </span>
              <span className="font-medium text-[#F4F6F5]">{article.authorRole}</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 font-mono tabular-nums">
            <span>
              <span className="text-[#9BA8A2]">Sections: </span>
              <span className="text-[#10E8A3]">{String(chapterCount).padStart(2, "0")}</span>
            </span>
            <span>
              <span className="text-[#9BA8A2]">Published: </span>
              <span className="text-[#F4F6F5]">{article.publishedAt}</span>
            </span>
          </div>
        </div>
      </div>

      <ArticleDetailReader article={article} relatedArticles={relatedArticles} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </>
  );
}
