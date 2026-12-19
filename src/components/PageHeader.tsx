import React from "react";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="border-b border-[#1F2E27] bg-[#050C09] pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#9BA8A2]">
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={crumb.label}>
                {index > 0 && <span aria-hidden="true">/</span>}
                {crumb.href ? (
                  crumb.href.startsWith("http") ? (
                    <a href={crumb.href} className="hover:text-[#F4F6F5]">
                      {crumb.label}
                    </a>
                  ) : (
                    <Link href={crumb.href} className="hover:text-[#F4F6F5]">
                      {crumb.label}
                    </Link>
                  )
                ) : (
                  <span className="text-[#F4F6F5]">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <p className="text-xs font-medium text-[#10E8A3]">{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl font-display text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.06] text-[#F4F6F5]">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#9BA8A2] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
