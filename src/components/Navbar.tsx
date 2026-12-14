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
  Cpu,
  Compass,
  Briefcase,
  Layers,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { ServiceIcon } from "./EnterpriseIcons";
import type { ServiceItem } from "@/lib/types";

interface NavbarProps {
  services: ServiceItem[];
}

const MOBILE_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMegaMenu: true },
  { label: "AI Solutions", href: "/ai-solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Our Work", href: "/work" },
  { label: "About Us", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ services }: NavbarProps) {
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
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#1F2E27] bg-[#050C09]/92 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#050C09]/80 to-transparent"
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
                  className="absolute right-0 top-[52px] w-64 rounded-xl border border-[#1F2E27] bg-[#0B1410]/95 p-2 shadow-2xl backdrop-blur-md"
                >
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
                    const isItemActive = pathname === href || (href === "/insights" && pathname.startsWith("/insights"));
                    return (
                      <Link
                        key={href}
                        href={href}
                        onClick={() => setOpenMenu(null)}
                        className={`group flex min-h-[44px] items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                          isItemActive
                            ? "bg-[#111D18] text-[#10E8A3]"
                            : "text-[#F4F6F5] hover:bg-[#111916]"
                        }`}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1F2E27] bg-[#050C09] text-[#10E8A3] transition-colors group-hover:border-[#10E8A3]/50">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-medium text-[#F4F6F5] group-hover:text-[#10E8A3]">
                            {label}
                          </span>
                          <span className="block text-[11px] text-[#9BA8A2]">{note}</span>
                        </span>
                      </Link>
                    );
                  })}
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

        {/* Desktop Solutions Mega Menu */}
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
              <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-6 shadow-2xl">
                <div className="mb-4 flex items-center justify-between border-b border-[#1F2E27] pb-3">
                  <div>
                    <p className="text-xs font-semibold text-[#10E8A3]">
                      Engineering Practices
                    </p>
                    <p className="text-sm text-[#9BA8A2]">
                      Dedicated AI and full-stack software practices built for production workloads.
                    </p>
                  </div>
                  <Link
                    href="/services"
                    onClick={() => setOpenMenu(null)}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-[#1F2E27] px-3.5 py-2 text-xs font-medium text-[#F4F6F5] hover:border-[#10E8A3]"
                  >
                    <span>All Services</span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
                  {services.map((service) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="group rounded-lg border border-[#1F2E27] bg-[#111916] p-3.5 transition-colors hover:border-[#10E8A3]/60 hover:bg-[#15221D]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2E27] bg-[#050C09] transition-colors group-hover:border-[#10E8A3]/50">
                          <ServiceIcon slug={service.slug} className="h-5 w-5" />
                        </span>
                        <span className="tabular-nums font-mono text-xs text-[#10E8A3]">
                          {service.order}
                        </span>
                      </div>
                      <p className="mt-3 font-display text-sm font-semibold text-[#F4F6F5] group-hover:text-[#10E8A3]">
                        {service.shortTitle}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#9BA8A2]">
                        {service.summary}
                      </p>
                    </Link>
                  ))}

                  <Link
                    href="/ai-solutions"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col justify-between rounded-lg border border-[#10E8A3]/40 bg-[#050C09] p-3.5 transition-colors hover:border-[#10E8A3]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#10E8A3]/40 bg-[#0B2219] text-[#10E8A3]">
                          <Cpu className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-medium text-[#10E8A3]">
                          AI Architecture
                        </span>
                      </div>
                      <p className="mt-3 font-display text-sm font-semibold text-[#F4F6F5]">
                        AI Solutions Platform
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#9BA8A2]">
                        Autonomous agents, RAG knowledge workspaces, and document pipelines.
                      </p>
                    </div>
                    <span className="mt-3 text-xs font-medium text-[#10E8A3] group-hover:underline">
                      Inspect AI Architecture
                    </span>
                  </Link>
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
