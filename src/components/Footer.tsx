import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { getStudioContactInfo } from "@/lib/contact-utils";
import { MAIN_SITE_ORIGIN } from "@/lib/verifyHost";
import type { SiteSettings, ServiceItem, IndustryItem } from "@/lib/types";

interface FooterProps {
  settings: SiteSettings;
  services: ServiceItem[];
  industries: IndustryItem[];
  isVerifySubdomain?: boolean;
}

export function Footer({
  settings,
  services,
  industries,
  isVerifySubdomain = false,
}: FooterProps) {
  const year = new Date().getFullYear();
  const contact = getStudioContactInfo(settings);

  if (isVerifySubdomain) {
    return (
      <footer className="border-t border-[#1F2E27] bg-[#050C09] py-10 text-[#F4F6F5]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <a href={`${MAIN_SITE_ORIGIN}/`} aria-label="SpaceOn Technology Home" className="inline-block">
              <BrandLogo className="h-10" />
            </a>
            <p className="mt-2 text-xs text-[#9BA8A2]">
              &copy; {year} {settings.companyName}. Official Credential Verification Portal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#9BA8A2]">
            <a
              href={`${MAIN_SITE_ORIGIN}/`}
              className="inline-flex min-h-[44px] items-center font-medium text-[#10E8A3] transition-colors hover:text-[#34F5B6]"
            >
              SpaceOn Home
            </a>
            <a
              href={`${MAIN_SITE_ORIGIN}/privacy-policy`}
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F4F6F5]"
            >
              Privacy Policy
            </a>
            <a
              href={`${MAIN_SITE_ORIGIN}/terms-and-conditions`}
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F4F6F5]"
            >
              Terms and Conditions
            </a>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-[#1F2E27] bg-[#050C09] pt-14 pb-8 text-[#F4F6F5] sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#1F2E27] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <BrandLogo className="h-12 sm:h-14" />
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#9BA8A2] sm:text-base">
              {settings.companyName} is an ISO 9001:2015 Certified AI systems and custom software
              engineering firm in <span className="text-[#F4F6F5]">{settings.location}</span>. We
              build production LLM applications, multi-tenant SaaS platforms, web and mobile
              products, and cloud infrastructure for startups and enterprises.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:col-span-5 lg:items-end">
            <p className="text-xs font-medium text-[#10E8A3]">
              Ahmedabad Engineering Studio
            </p>
            <p className="text-sm text-[#C5D0CB] lg:text-right">{contact.officeAddress}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[#F4F6F5]">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-[44px] items-center underline decoration-[#2B4036] underline-offset-4 transition-colors hover:text-[#10E8A3] hover:decoration-[#10E8A3]"
              >
                {contact.email}
              </a>
              {contact.hasRealPhone && (
                <span className="tabular-nums text-[#C5D0CB]">{contact.phone}</span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 sm:gap-10 sm:py-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-sm font-medium text-[#F4F6F5]">
              Engineering Services
            </h2>
            <ul className="mt-3 grid grid-cols-1">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] transition-colors hover:text-[#F4F6F5]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-display text-sm font-medium text-[#F4F6F5]">
              AI &amp; Industries
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 lg:grid-cols-1">
              <li>
                <Link
                  href="/ai-solutions"
                  className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] transition-colors hover:text-[#10E8A3]"
                >
                  AI Solutions
                </Link>
              </li>
              {industries.slice(0, 6).map((industry) => (
                <li key={industry.id}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] transition-colors hover:text-[#F4F6F5]"
                  >
                    {industry.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/industries"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#F4F6F5] underline decoration-[#2B4036] underline-offset-4 transition-colors hover:text-[#10E8A3] hover:decoration-[#10E8A3]"
                >
                  All 8 Industries
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div>
              <h2 className="font-display text-sm font-medium text-[#F4F6F5]">
                Company &amp; Governance
              </h2>
              <ul className="mt-3 grid grid-cols-1">
                <li>
                  <Link
                    href="/about"
                    className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] transition-colors hover:text-[#F4F6F5]"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] transition-colors hover:text-[#F4F6F5]"
                  >
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insights"
                    className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] transition-colors hover:text-[#F4F6F5]"
                  >
                    Insights
                  </Link>
                </li>
                <li>
                  <Link
                    href="/verify-certificate"
                    className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] transition-colors hover:text-[#10E8A3]"
                  >
                    Verify Certificate
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] transition-colors hover:text-[#F4F6F5]"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] transition-colors hover:text-[#F4F6F5]"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="border-t border-[#1F2E27] pt-5">
              <p className="text-xs font-medium text-[#9BA8A2]">Channels</p>
              <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                <a
                  href={settings.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-[#F4F6F5] transition-colors hover:text-[#10E8A3]"
                >
                  LinkedIn
                </a>
                <a
                  href={settings.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-[#F4F6F5] transition-colors hover:text-[#10E8A3]"
                >
                  GitHub
                </a>
                <a
                  href={settings.socialLinks.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-[#F4F6F5] transition-colors hover:text-[#10E8A3]"
                >
                  X (Twitter)
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#1F2E27] pt-6 text-xs text-[#9BA8A2] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {settings.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F4F6F5]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F4F6F5]"
            >
              Terms and Conditions
            </Link>
            <Link
              href="/admin"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#10E8A3]"
            >
              CMS Console
            </Link>
          </div>
        </div>

        <div className="mt-6 select-none overflow-hidden" aria-hidden="true">
          <p className="text-center font-display text-[clamp(2.5rem,9vw,6.25rem)] font-medium leading-[0.88] tracking-[-0.04em] text-[#111D17]">
            SPACEON
          </p>
        </div>
      </div>
    </footer>
  );
}
