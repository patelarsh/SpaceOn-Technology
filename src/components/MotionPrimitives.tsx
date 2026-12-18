"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function RevealBlock({ children, delay = 0, className = "" }: RevealBlockProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el || prefersReducedMotion()) return;
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) return;

      gsap.from(el, {
        y: 14,
        opacity: 0.25,
        duration: 0.45,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 96%",
          once: true,
        },
      });
    },
    { scope: containerRef, dependencies: [delay] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

interface HeroMotionRootProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroMotionRoot({ children, className = "" }: HeroMotionRootProps) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-reveal]", {
        y: 18,
        duration: 0.65,
        stagger: 0.08,
        clearProps: "transform",
      })
        .from(
          "[data-hero-visual]",
          {
            y: 22,
            scale: 0.985,
            duration: 0.72,
            clearProps: "transform",
          },
          "-=0.45"
        )
        .from(
          "[data-hero-sector]",
          {
            y: 14,
            duration: 0.48,
            stagger: 0.045,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.42"
        );
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className={className}>
      {children}
    </section>
  );
}

interface MagneticLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
}

export function MagneticLink({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;

      xToRef.current = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
      yToRef.current = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

      return () => {
        xToRef.current = null;
        yToRef.current = null;
      };
    },
    { scope: ref }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current || !xToRef.current || !yToRef.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
    xToRef.current(x);
    yToRef.current(y);
  };

  const reset = () => {
    xToRef.current?.(0);
    yToRef.current?.(0);
  };

  const baseStyles =
    variant === "primary"
      ? "bg-[#10E8A3] hover:bg-[#34F5B6] active:bg-[#0DD193] text-[#050C09] font-semibold border border-[#10E8A3]"
      : variant === "secondary"
        ? "bg-[#0B1410] hover:bg-[#111916] active:bg-[#16221D] text-[#F4F6F5] border border-[#1F2E27]"
        : "bg-transparent hover:bg-white/5 text-[#F4F6F5] border border-transparent";

  return (
    <Link
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${baseStyles} ${className}`}
    >
      {children}
    </Link>
  );
}
