"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Mail,
  BookOpen,
  ShieldCheck,
  Award,
  Cpu,
  Compass,
  Briefcase,
  Layers,
  ExternalLink,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { ServiceIcon } from "./EnterpriseIcons";
import { MAIN_SITE_ORIGIN } from "@/lib/verifyHost";
import type { ServiceItem } from "@/lib/types";

interface NavbarProps {
  services: ServiceItem[];
  isVerifySubdomain?: boolean;
}

const MOBILE_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMegaMenu: true },
  { label: "AI Solutions", href: "/ai-solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Our Work", href: "/work" },
  { label: "About Us", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Verify Certificate", href: "/verify-certificate" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ services, isVerifySubdomain = false }: NavbarProps) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<{ kind: "services" | "company"; path: string } | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHoverAt = useRef<number>(0);

  const servicesOpen = openMenu?.kind === "services" && openMenu.path === pathname;
  const companyOpen = openMenu?.kind === "company" && openMenu.path === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const setMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prev) => {
      const currentlyOpen = prev === pathname;
      const next = typeof open === "function" ? open(currentlyOpen) : open;
      return next ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpenPath(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const lgMedia = window.matchMedia("(min-width: 1024px)");
    const onViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileOpenPath(null);
      } else {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    lgMedia.addEventListener("change", onViewportChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      lgMedia.removeEventListener("change", onViewportChange);
    };
  }, []);

  const openDropdown = (kind: "services" | "company") => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    if (openMenu?.kind !== kind || openMenu?.path !== pathname) {
      openedByHoverAt.current = Date.now();
    }
    setOpenMenu({ kind, path: pathname });
  };

  const toggleDropdown = (kind: "services" | "company") => {
    const isCurrentlyOpen = openMenu?.kind === kind && openMenu?.path === pathname;
    if (isCurrentlyOpen && Date.now() - openedByHoverAt.current < 450) {
      return;
    }
    setOpenMenu(isCurrentlyOpen ? null : { kind, path: pathname });
  };

  const scheduleClose = () => {
    hoverCloseTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  const navTabBase =
    "inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 font-sans text-sm font-medium leading-none tracking-normal transition-all duration-200";
  const navTabActive =
    "bg-[#111D18] text-[#F4F6F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.10),inset_0_-2px_0_#10E8A3]";
  const navTabInactive =
    "text-[#C5D0CB] hover:bg-white/[0.05] hover:text-[#F4F6F5]";
  const navLabelClass = "text-sm font-medium leading-none tracking-normal text-inherit";

  if (isVerifySubdomain) {
    return (
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "border-b border-[#1F2E27] bg-[#050C09]/98 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#050C09]/85 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href={`${MAIN_SITE_ORIGIN}/`}
            aria-label="SpaceOn Technology Home"
            className="shrink-0 rounded-md py-1 focus-visible:outline-2"
          >
            <BrandLogo priority />
          </a>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#1F2E27] bg-[#0B1410] px-3 py-1.5 text-xs font-medium text-[#10E8A3]">
              <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Credential Verification Portal</span>
            </span>

            <a
              href={`${MAIN_SITE_ORIGIN}/`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#10E8A3] px-4 py-2 text-[13px] font-semibold text-[#050C09] shadow-[0_0_20px_rgba(16,232,163,0.18)] transition-all hover:bg-[#34F5B6] hover:shadow-[0_0_24px_rgba(16,232,163,0.3)] active:bg-[#0DD193]"
            >
              <span>SpaceOn Home</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#1F2E27] bg-[#050C09]/98 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#050C09]/85 to-transparent"
      }`}
    >
      <div
        ref={navContainerRef}
        className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          aria-label="SpaceOn Technology Home"
          className="shrink-0 rounded-md py-1 focus-visible:outline-2"
        >
          <BrandLogo priority />
        </Link>

        {/* Centered frosted 5-tab navigation bar */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 rounded-xl border border-white/[0.09] bg-[#0B1410]/85 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md"
        >
          <div
            onMouseEnter={() => openDropdown("services")}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-mega-menu"
              onClick={() => toggleDropdown("services")}
              className={`${navTabBase} ${
                servicesOpen || pathname.startsWith("/services")
                  ? navTabActive
                  : navTabInactive
              }`}
            >
              <span className={navLabelClass}>Solutions</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-[#10E8A3]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          <Link
            href="/ai-solutions"
            className={`${navTabBase} ${
              pathname.startsWith("/ai-solutions") ? navTabActive : navTabInactive
            }`}
          >
            <span className={navLabelClass}>AI Solutions</span>
          </Link>

          <Link
            href="/industries"
            className={`${navTabBase} ${
              pathname.startsWith("/industries") ? navTabActive : navTabInactive
            }`}
          >
            <span className={navLabelClass}>Industries</span>
          </Link>

          <Link
            href="/work"
            className={`${navTabBase} ${
              pathname.startsWith("/work") ? navTabActive : navTabInactive
            }`}
          >
            <span className={navLabelClass}>Case studies</span>
          </Link>

          <div
            className="relative"
            onMouseEnter={() => openDropdown("company")}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={companyOpen}
              aria-controls="company-menu"
              onClick={() => toggleDropdown("company")}
              className={`${navTabBase} ${
                companyOpen ||
                pathname === "/about" ||
                pathname.startsWith("/insights") ||
                pathname === "/verify-certificate" ||
                pathname === "/careers" ||
                pathname === "/contact"
                  ? navTabActive
                  : navTabInactive
              }`}
            >
              <span className={navLabelClass}>Company</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                  companyOpen ? "rotate-180 text-[#10E8A3]" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {companyOpen && (
                <motion.div
                  id="company-menu"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 top-[52px] w-72 overflow-hidden rounded-2xl border border-[#1F2E27] bg-[#07100C]/98 shadow-[0_20px_44px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
                >
                  <div className="p-1.5">
                    <p className="px-3 pt-1.5 pb-1 text-[11px] font-medium text-[#9BA8A2]">
                      SpaceOn Studio
                    </p>
                    {[
                      {
                        label: "About Us",
                        note: "Philosophy & mission",
                        href: "/about",
                        Icon: Compass,
                      },
                      {
                        label: "Insights & Blog",
                        note: "Technical articles",
                        href: "/insights",
                        Icon: BookOpen,
                      },
                      {
                        label: "Verify Certificate",
                        note: "Validate issued credentials",
                        href: "/verify-certificate",
                        Icon: Award,
                      },
                      {
                        label: "Careers",
                        note: "Open roles in Ahmedabad",
                        href: "/careers",
                        Icon: Briefcase,
                      },
                      {
                        label: "Contact",
                        note: "Scope a new project",
                        href: "/contact",
                        Icon: Mail,
                      },
                    ].map(({ label, note, href, Icon }) => {
                      const isItemActive =
                        pathname === href || (href === "/insights" && pathname.startsWith("/insights"));
                      return (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setOpenMenu(null)}
                          className={`group flex min-h-[44px] items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors ${
                            isItemActive
                              ? "bg-[#111D18] text-[#F4F6F5]"
                              : "text-[#F4F6F5] hover:bg-white/[0.04]"
                          }`}
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isItemActive
                                ? "border-[#10E8A3]/45 bg-[#050C09] text-[#10E8A3]"
                                : "border-[#1F2E27] bg-[#0B1410] text-[#C5D0CB] group-hover:border-[#10E8A3]/45 group-hover:text-[#10E8A3]"
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span
                              className={`block font-medium transition-colors ${
                                isItemActive ? "text-[#10E8A3]" : "text-[#F4F6F5] group-hover:text-[#10E8A3]"
                              }`}
                            >
                              {label}
                            </span>
                            <span className="block text-[11px] text-[#9BA8A2]">{note}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#1F2E27] bg-[#0B1410] px-4 py-2.5">
                    <span className="text-[11px] text-[#9BA8A2]">Need a technical scope?</span>
                    <Link
                      href="/contact#inquiry-form"
                      onClick={() => setOpenMenu(null)}
                      className="text-xs font-medium text-[#10E8A3] hover:underline"
                    >
                      Start inquiry
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right utility icon group + mint primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-0.5 rounded-xl border border-white/[0.09] bg-[#0B1410]/85 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
            <Link
              href="/insights"
              aria-label="Browse Insights and Articles"
              title="Insights"
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg transition-colors ${
                pathname.startsWith("/insights")
                  ? "bg-[#111D18] text-[#10E8A3]"
                  : "text-[#F4F6F5] hover:bg-white/[0.06] hover:text-[#10E8A3]"
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              aria-label="Contact SpaceOn Technology"
              title="Contact"
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg transition-colors ${
                pathname === "/contact"
                  ? "bg-[#111D18] text-[#10E8A3]"
                  : "text-[#F4F6F5] hover:bg-white/[0.06] hover:text-[#10E8A3]"
              }`}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/admin"
              aria-label="CMS Admin Console"
              title="CMS Console"
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg transition-colors ${
                pathname.startsWith("/admin")
                  ? "bg-[#111D18] text-[#10E8A3]"
                  : "text-[#F4F6F5] hover:bg-white/[0.06] hover:text-[#10E8A3]"
              }`}
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <Link
            href="/contact#inquiry-form"
            className="hidden sm:inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl bg-[#10E8A3] px-4 py-2 text-[13px] font-semibold text-[#050C09] shadow-[0_0_20px_rgba(16,232,163,0.18)] transition-all hover:bg-[#34F5B6] hover:shadow-[0_0_24px_rgba(16,232,163,0.3)] active:bg-[#0DD193]"
          >
            Request a quote
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#1F2E27] bg-[#0B1410] px-3 text-xs font-medium text-[#F4F6F5] lg:hidden"
          >
            {mobileOpen ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="h-4 w-4" aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>

        {/* Desktop Solutions Mega Menu (Obsidian Directory + Soft Alabaster Flagship Panel) */}
        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              id="services-mega-menu"
              onMouseEnter={() => openDropdown("services")}
              onMouseLeave={scheduleClose}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 top-[74px] mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
            >
              <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#1F2E27] bg-[#07100C]/98 shadow-[0_24px_48px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl lg:grid-cols-12">
                {/* Left 8 Cols: Clean 2-Column Practice Directory */}
                <div className="p-6 lg:col-span-8">
                  <div className="mb-4 flex items-center justify-between border-b border-[#1F2E27] pb-3">
                    <p className="text-xs font-medium text-[#10E8A3]">
                      Engineering Practices
                    </p>
                    <Link
                      href="/services"
                      onClick={() => setOpenMenu(null)}
                      className="text-xs font-medium text-[#C5D0CB] underline decoration-[#2B4036] underline-offset-4 transition-colors hover:text-[#10E8A3] hover:decoration-[#10E8A3]"
                    >
                      All 7 practices
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {services.map((service) => {
                      const isServiceActive = pathname === `/services/${service.slug}`;
                      return (
                        <Link
                          key={service.id}
                          href={`/services/${service.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                            isServiceActive
                              ? "bg-[#111D18]"
                              : "hover:bg-white/[0.04]"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isServiceActive
                                ? "border-[#10E8A3]/50 bg-[#050C09]"
                                : "border-[#1F2E27] bg-[#0B1410] group-hover:border-[#10E8A3]/45"
                            }`}
                          >
                            <ServiceIcon slug={service.slug} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span
                                className={`truncate font-display text-sm font-medium transition-colors ${
                                  isServiceActive
                                    ? "text-[#10E8A3]"
                                    : "text-[#F4F6F5] group-hover:text-[#10E8A3]"
                                }`}
                              >
                                {service.shortTitle}
                              </span>
                              <span className="tabular-nums font-mono text-[11px] text-[#9BA8A2]">
                                {service.order}
                              </span>
                            </div>
                            <p className="mt-0.5 line-clamp-1 text-xs text-[#9BA8A2]">
                              {service.summary}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Right 4 Cols: Soft Alabaster Highlight Panel */}
                <div className="flex flex-col justify-between border-t border-[#1F2E27] bg-[#F4F6F5] p-6 text-[#111715] lg:col-span-4 lg:border-t-0 lg:border-l">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#046A49]">
                      <Cpu className="h-4 w-4" aria-hidden="true" />
                      <span>Applied AI Architecture</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-medium leading-snug text-[#111715]">
                      AI Solutions Platform
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4A5852]">
                      Autonomous tool-using agents, permission-aware RAG retrieval, and structured document intelligence pipelines built for production workloads.
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#D3DDD8] pt-4">
                    <Link
                      href="/ai-solutions"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#050C09] px-4 py-2.5 text-xs font-semibold text-[#F4F6F5] transition-colors hover:bg-[#046A49]"
                    >
                      Explore AI Architecture
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#1F2E27] bg-[#050C09] lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-h-[calc(100dvh-74px)] max-w-7xl flex-col gap-1 overflow-y-auto px-4 py-4 sm:px-6"
            >
              {MOBILE_NAV_LINKS.map((item) => {
                if (item.hasMegaMenu) {
                  return (
                    <div key={item.href} className="rounded-lg border border-[#1F2E27] bg-[#0B1410]">
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        className="flex min-h-[44px] w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-[#F4F6F5]"
                      >
                        <span>Services</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#9BA8A2] transition-transform ${
                            mobileServicesOpen ? "rotate-180 text-[#10E8A3]" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div className="border-t border-[#1F2E27] px-3 py-2 flex flex-col gap-1">
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="flex min-h-[44px] items-center gap-2.5 rounded-md px-3 text-sm font-medium text-[#10E8A3]"
                          >
                            <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>All Engineering Services</span>
                          </Link>
                          {services.map((s) => (
                            <Link
                              key={s.id}
                              href={`/services/${s.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex min-h-[44px] items-center gap-2.5 rounded-md px-3 text-sm text-[#9BA8A2] hover:bg-white/5 hover:text-[#F4F6F5]"
                            >
                              <ServiceIcon slug={s.slug} className="h-4 w-4 shrink-0" />
                              <span>{s.shortTitle}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-lg px-4 py-2.5 text-sm font-medium ${
                      pathname === item.href
                        ? "bg-[#111916] text-[#F4F6F5]"
                        : "text-[#9BA8A2] hover:bg-white/5 hover:text-[#F4F6F5]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 pt-3 border-t border-[#1F2E27] flex flex-col gap-2">
                <Link
                  href="/contact#inquiry-form"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#10E8A3] px-4 py-3 text-sm font-semibold text-[#050C09]"
                >
                  Request a quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
