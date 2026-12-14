"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function RevealBlock({ children, delay = 0, className = "" }: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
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
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReduced || !ref.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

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
      style={
        prefersReduced
          ? undefined
          : {
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
              transition: offset.x === 0 && offset.y === 0 ? "transform 280ms cubic-bezier(0.22,1,0.36,1)" : "transform 60ms linear",
            }
      }
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${baseStyles} ${className}`}
    >
      {children}
    </Link>
  );
}
