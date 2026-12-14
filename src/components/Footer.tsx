import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import type { SiteSettings, ServiceItem, IndustryItem } from "@/lib/types";

interface FooterProps {
  settings: SiteSettings;
  services: ServiceItem[];
  industries: IndustryItem[];
}

export function Footer({ settings, services, industries }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1F2E27] bg-[#050C09] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#1F2E27] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <BrandLogo className="h-12 sm:h-14" />
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9BA8A2]">
              {settings.companyName} is an ISO 9001:2015 Certified AI systems and custom software
              engineering firm in <span className="text-[#F4F6F5]">{settings.location}</span>. We
              build production LLM applications, multi-tenant SaaS platforms, web and mobile
              products, and cloud infrastructure for startups and enterprises.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3">
            <p className="text-xs font-medium text-[#10E8A3]">
              Ahmedabad Engineering Studio
            </p>
            <p className="text-sm text-[#9BA8A2] lg:text-right">{settings.officeAddress}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-[#F4F6F5]">
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex min-h-[44px] items-center underline decoration-[#2B4036] underline-offset-4 hover:decoration-[#10E8A3]"
              >
                {settings.email}
              </a>
              <span className="text-[#9BA8A2]">{settings.phone}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-sm font-semibold text-[#F4F6F5]">
              Engineering Services
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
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
            <h2 className="font-display text-sm font-semibold text-[#F4F6F5]">
              AI &amp; Industries
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <li>
                <Link
                  href="/ai-solutions"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#10E8A3] hover:underline"
                >
                  AI Solutions Architecture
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
                  className="inline-flex min-h-[44px] items-center text-sm text-[#10E8A3] hover:underline"
                >
                  All 8 Industries
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <h2 className="font-display text-sm font-semibold text-[#F4F6F5]">
                Company &amp; Governance
              </h2>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-0">
                <li>
                  <Link href="/about" className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] hover:text-[#F4F6F5]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] hover:text-[#F4F6F5]">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] hover:text-[#F4F6F5]">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] hover:text-[#F4F6F5]">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="inline-flex min-h-[44px] items-center text-sm text-[#9BA8A2] hover:text-[#F4F6F5]">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="inline-flex min-h-[44px] items-center text-sm text-[#10E8A3] hover:text-[#F4F6F5]">
                    CMS Console
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-[#1F2E27] bg-[#0B1410] p-4">
              <p className="text-xs font-medium text-[#9BA8A2]">
                Connect
              </p>
              <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                <a
                  href={settings.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-[#F4F6F5] hover:text-[#10E8A3]"
                >
                  LinkedIn
                </a>
                <a
                  href={settings.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-[#F4F6F5] hover:text-[#10E8A3]"
                >
                  GitHub
                </a>
                <a
                  href={settings.socialLinks.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-[#F4F6F5] hover:text-[#10E8A3]"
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
            <Link href="/privacy-policy" className="inline-flex min-h-[44px] items-center hover:text-[#F4F6F5]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="inline-flex min-h-[44px] items-center hover:text-[#F4F6F5]">
              Terms and Conditions
            </Link>
          </div>
        </div>

        <div className="mt-8 select-none overflow-hidden pt-2" aria-hidden="true">
          <p className="font-display text-center text-[clamp(3.25rem,14vw,11rem)] font-bold leading-[0.86] tracking-[-0.04em] text-[#1F2E27]/65">
            SPACEON
          </p>
        </div>
      </div>
    </footer>
  );
}
