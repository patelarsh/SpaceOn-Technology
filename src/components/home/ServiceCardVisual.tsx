"use client";

import React from "react";
import {
  Code2,
  Database,
  Layers,
  Lock,
  Palette,
  PenTool,
  ShieldCheck,
  Sliders,
  Smartphone,
  Users,
  Workflow,
} from "lucide-react";

interface ServiceCardVisualProps {
  slug: string;
}

/* 01: Deep Emerald concentric AI ripple */
function AIArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-5 sm:p-7"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,232,163,0.22),transparent_62%)]" />

      <div className="relative flex items-center justify-center">
        <div className="flex h-36 w-36 items-center justify-center rounded-[26px] border border-[#10E8A3]/[0.14] bg-white/[0.015] backdrop-blur-[2px] sm:h-40 sm:w-40 sm:rounded-[28px]">
          <div className="flex h-28 w-28 items-center justify-center rounded-[20px] border border-[#10E8A3]/[0.20] bg-white/[0.02] backdrop-blur-[2px] sm:h-32 sm:w-32 sm:rounded-[22px]">
            <div className="flex h-[88px] w-[88px] items-center justify-center rounded-[16px] border border-white/[0.14] bg-white/[0.03] backdrop-blur-sm sm:h-24 sm:w-24">
              <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-[12px] border border-white/[0.18] bg-gradient-to-b from-white/[0.16] via-[#10E8A3]/[0.14] to-white/[0.03] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_28px_rgba(16,232,163,0.22)] backdrop-blur-md transition-transform duration-500 ease-out group-hover:scale-105 sm:h-[72px] sm:w-[72px]">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.18] via-transparent to-transparent" />
                <span className="relative z-10 font-display text-xl font-semibold tracking-tight text-[#10E8A3] sm:text-2xl">
                  AI
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 02: Frosted backlit modular architecture telemetry chart matching reference style in emerald theme */
function CustomSoftwareArtwork() {
  const columns = [
    { back: 36, front: 26, peak: false },
    { back: 68, front: 48, peak: false },
    { back: 88, front: 72, peak: false },
    { back: 76, front: 54, peak: false },
    { back: 94, front: 82, peak: true },
    { back: 82, front: 62, peak: false },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-end justify-center overflow-hidden px-5 pt-4"
    >
      {/* Ambient emerald backlight behind frosted panel */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_25%,rgba(16,232,163,0.18),transparent_68%)]" />

      {/* Translucent Frosted Glass Chart Frame */}
      <div className="relative z-10 w-full overflow-hidden rounded-t-xl border border-b-0 border-white/[0.12] bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-transparent p-3.5 pb-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1">
        {/* Header Bar */}
        <div className="mb-2.5 flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10E8A3]" />
            <div className="h-1.5 w-11 rounded-full bg-white/[0.22]" />
          </div>
          <div className="flex flex-col gap-[2px] opacity-45">
            <span className="h-[2px] w-[2px] rounded-full bg-white" />
            <span className="h-[2px] w-[2px] rounded-full bg-white" />
            <span className="h-[2px] w-[2px] rounded-full bg-white" />
          </div>
        </div>

        {/* Plot Area: Y-axis ticks + 6 paired frosted glass bar columns */}
        <div className="flex items-stretch gap-2.5">
          <div className="flex h-[74px] flex-col justify-between py-1">
            <span className="h-[3px] w-3 rounded-full bg-white/[0.16]" />
            <span className="h-[3px] w-2.5 rounded-full bg-white/[0.12]" />
            <span className="h-[3px] w-3 rounded-full bg-white/[0.10]" />
            <span className="h-[3px] w-2 rounded-full bg-white/[0.08]" />
          </div>

          <div className="flex-1">
            <div className="flex h-[74px] items-end justify-between gap-2 border-b border-white/[0.08] px-1">
              {columns.map((col, idx) => (
                <div
                  key={idx}
                  className="flex h-full flex-1 items-end justify-center gap-[3px]"
                >
                  <div
                    style={{ height: `${col.back}%` }}
                    className="w-[7px] rounded-t-[3px] border border-b-0 border-white/[0.09] bg-gradient-to-b from-white/[0.12] to-white/[0.02]"
                  />
                  <div
                    style={{ height: `${col.front}%` }}
                    className={`w-[7px] rounded-t-[3px] border border-b-0 ${
                      col.peak
                        ? "border-[#10E8A3]/45 bg-gradient-to-b from-[#10E8A3]/60 via-[#10E8A3]/25 to-transparent shadow-[0_0_12px_rgba(16,232,163,0.3)]"
                        : "border-white/[0.16] bg-gradient-to-b from-white/[0.24] via-white/[0.08] to-transparent"
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* X-axis tick pills */}
            <div className="mt-1.5 flex items-center justify-between gap-2 px-1">
              {columns.map((_, idx) => (
                <div key={idx} className="flex flex-1 justify-center">
                  <span className="h-[3px] w-3.5 rounded-full bg-white/[0.12]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 03: Soft backlit frosted browser wireframe matching reference style in emerald theme */
function WebPlatformsArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-end justify-center overflow-hidden px-5 pt-4"
    >
      {/* Top ambient emerald backlight behind browser */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(16,232,163,0.16),transparent_68%)]" />

      {/* Translucent Frosted Browser Frame */}
      <div className="relative z-10 w-full overflow-hidden rounded-t-xl border border-b-0 border-white/[0.10] bg-gradient-to-b from-white/[0.07] via-white/[0.025] to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1">
        {/* Softly Lit Window Header Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.04] px-3 py-2">
          <div className="flex items-center gap-1">
            <span className="h-1 w-1 rounded-full bg-white/35" />
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span className="h-1 w-1 rounded-full bg-white/20" />
          </div>
          <span className="h-3 w-3 rounded-[3px] border border-white/[0.16] bg-white/[0.10]" />
        </div>

        {/* Soft Translucent Interior Grid */}
        <div className="grid grid-cols-12 items-center gap-3 p-3.5">
          <div className="col-span-5 space-y-2 pl-1">
            <div className="h-1.5 w-14 rounded-full bg-white/[0.14]" />
            <div className="h-1.5 w-20 rounded-full bg-white/[0.09]" />
            <div className="h-1.5 w-12 rounded-full bg-white/[0.07]" />
            <div className="pt-1">
              <span className="inline-block h-2 w-7 rounded-full bg-[#10E8A3]/40" />
            </div>
          </div>

          <div className="col-span-7 flex h-[68px] items-center justify-center rounded-lg border border-white/[0.09] bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <Code2 className="h-6 w-6 text-[#10E8A3]/75 drop-shadow-[0_0_12px_rgba(16,232,163,0.35)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* 04: Frosted mobile device frame with recessed left card, floating toast, and tilted runtime keys */
function MobileAppsArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-end justify-center overflow-hidden px-4 pt-4"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(16,232,163,0.16),transparent_65%)]" />

      {/* Upper-Left Tilted Runtime Tile */}
      <div className="absolute top-6 left-6 z-10 flex h-9 w-9 -rotate-12 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.05] shadow-[0_8px_20px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-300 group-hover:-rotate-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/tech-logos/flutter.svg"
          alt=""
          width={16}
          height={16}
          className="h-4 w-4 object-contain opacity-85"
        />
      </div>

      {/* Lower-Right Tilted Runtime Tile */}
      <div className="absolute right-6 bottom-5 z-10 flex h-9 w-9 rotate-12 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.05] shadow-[0_8px_20px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-300 group-hover:rotate-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/tech-logos/react-native.svg"
          alt=""
          width={16}
          height={16}
          className="h-4 w-4 object-contain opacity-85"
        />
      </div>

      {/* Center Device Composition */}
      <div className="relative z-10 flex items-end justify-center">
        {/* Recessed Left-Tilted Companion Screen */}
        <div className="mr-[-42px] mb-1 h-24 w-20 -rotate-12 rounded-t-xl border border-b-0 border-white/[0.08] bg-white/[0.03] p-2 opacity-60 backdrop-blur-sm">
          <div className="h-1.5 w-8 rounded-full bg-white/20" />
          <div className="mt-1.5 h-1.5 w-11 rounded-full bg-white/10" />
        </div>

        {/* Main Frosted Phone Bezel */}
        <div className="relative w-[132px] rounded-t-2xl border border-b-0 border-white/[0.14] bg-gradient-to-b from-white/[0.10] via-white/[0.04] to-transparent p-3 pb-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
          {/* App Top Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
            <div className="h-1.5 w-14 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full border border-white/20 bg-white/10" />
          </div>

          <div className="mt-2.5 space-y-1.5">
            <div className="h-1.5 w-16 rounded-full bg-white/12" />
            <div className="h-1.5 w-10 rounded-full bg-white/[0.08]" />
          </div>

          {/* Floating Foreground Interactive App Card */}
          <div className="relative mt-2.5 -mr-5 flex items-center gap-2.5 rounded-lg border border-white/[0.16] bg-[#101D17]/95 px-2.5 py-2 shadow-[0_12px_28px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#10E8A3]/40 bg-[#0A1712] text-[#10E8A3]">
              <Smartphone className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="h-1.5 w-14 rounded-full bg-white/30" />
              <div className="h-1 w-10 rounded-full bg-[#10E8A3]/55" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 05: Seamless frosted glass SaaS cloud hub with 6 backlit orbiting nodes */
function SaaSArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-4"
    >
      {/* Strong centered emerald backlight behind frosted cloud */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(16,232,163,0.24),transparent_64%)]" />

      {/* Dashed Radial Hub Connectors aligned via percentage coordinates */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full">
        <line
          x1="15%"
          y1="20%"
          x2="50%"
          y2="50%"
          stroke="rgba(16,232,163,0.28)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <line
          x1="85%"
          y1="20%"
          x2="50%"
          y2="50%"
          stroke="rgba(16,232,163,0.28)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <line
          x1="15%"
          y1="80%"
          x2="50%"
          y2="50%"
          stroke="rgba(16,232,163,0.28)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <line
          x1="85%"
          y1="80%"
          x2="50%"
          y2="50%"
          stroke="rgba(16,232,163,0.28)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <line
          x1="50%"
          y1="14%"
          x2="50%"
          y2="50%"
          stroke="rgba(16,232,163,0.34)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <line
          x1="50%"
          y1="86%"
          x2="50%"
          y2="50%"
          stroke="rgba(16,232,163,0.34)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
      </svg>

      {/* 6 Symmetrical Frosted Glass Orbiting Nodes */}
      <div className="absolute top-4 left-8 flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.16] bg-gradient-to-b from-white/[0.14] to-white/[0.03] text-[#C5D1CC] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_14px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <Users className="h-3.5 w-3.5" />
      </div>
      <div className="absolute top-2.5 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-lg border border-[#10E8A3]/45 bg-gradient-to-b from-[#10E8A3]/25 to-white/[0.04] text-[#10E8A3] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_16px_rgba(16,232,163,0.24)] backdrop-blur-md">
        <Layers className="h-3.5 w-3.5" />
      </div>
      <div className="absolute top-4 right-8 flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.16] bg-gradient-to-b from-white/[0.14] to-white/[0.03] text-[#C5D1CC] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_14px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <Lock className="h-3.5 w-3.5" />
      </div>
      <div className="absolute bottom-4 left-8 flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.16] bg-gradient-to-b from-white/[0.14] to-white/[0.03] text-[#C5D1CC] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_14px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <Database className="h-3.5 w-3.5" />
      </div>
      <div className="absolute bottom-2.5 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-lg border border-[#10E8A3]/45 bg-gradient-to-b from-[#10E8A3]/25 to-white/[0.04] text-[#10E8A3] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_16px_rgba(16,232,163,0.24)] backdrop-blur-md">
        <Workflow className="h-3.5 w-3.5" />
      </div>
      <div className="absolute right-8 bottom-4 flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.16] bg-gradient-to-b from-white/[0.14] to-white/[0.03] text-[#C5D1CC] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_14px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <ShieldCheck className="h-3.5 w-3.5" />
      </div>

      {/* Center Seamless Frosted Cloud Hub with "SaaS" */}
      <div className="relative z-10 flex h-[66px] w-[118px] items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 120 68"
          fill="none"
          className="h-full w-full drop-shadow-[0_10px_26px_rgba(16,232,163,0.24)]"
        >
          <defs>
            <linearGradient
              id="saasCloudGlass"
              x1="60"
              y1="4"
              x2="60"
              y2="64"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="55%" stopColor="rgba(16,232,163,0.12)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
            </linearGradient>
            <linearGradient
              id="saasCloudRim"
              x1="60"
              y1="4"
              x2="60"
              y2="64"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(255,255,255,0.34)" />
              <stop offset="50%" stopColor="rgba(16,232,163,0.28)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.10)" />
            </linearGradient>
          </defs>
          <path
            d="M32 62 H90 C103.8 62 115 51.2 115 37.8 C115 25.4 105.4 15.2 93.2 14.1 C88.3 6.2 79.4 1.5 69.2 1.5 C55.6 1.5 44.3 10.7 41.2 23.2 C38.5 21.8 35.4 21 32 21 C20.4 21 11 30.2 11 41.5 C11 52.8 20.4 62 32 62 Z"
            fill="url(#saasCloudGlass)"
            stroke="url(#saasCloudRim)"
            strokeWidth="1.25"
          />
        </svg>
        <span className="absolute mt-2.5 font-display text-[15px] font-semibold tracking-tight text-[#F4F6F5] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          SaaS
        </span>
      </div>
    </div>
  );
}

/* 06: Tilted frosted hexagon honeycomb in emerald obsidian theme */
function CloudDevOpsArtwork() {
  const hexes: { x: number; y: number; logo?: string }[] = [
    { x: 18, y: -14 },
    { x: 98, y: -14, logo: "/tech-logos/aws.svg" },
    { x: 178, y: -14, logo: "/tech-logos/google-cloud.svg" },
    { x: 58, y: 46, logo: "/tech-logos/docker.svg" },
    { x: 138, y: 46, logo: "/tech-logos/kubernetes.svg" },
    { x: 218, y: 46, logo: "/tech-logos/azure.svg" },
    { x: 18, y: 106 },
    { x: 98, y: 106, logo: "/tech-logos/python.svg" },
    { x: 178, y: 106 },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(16,232,163,0.22),transparent_68%)]" />

      <div className="relative h-full w-full -rotate-12 scale-110">
        {hexes.map((hex, idx) => (
          <div
            key={idx}
            style={{
              left: `${hex.x}px`,
              top: `${hex.y}px`,
              clipPath:
                "polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)",
            }}
            className="absolute flex h-[72px] w-[72px] items-center justify-center bg-gradient-to-br from-white/[0.22] via-white/[0.07] to-white/[0.02] p-px transition-transform duration-300 group-hover:scale-105"
          >
            <div
              style={{
                clipPath:
                  "polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)",
              }}
              className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-white/[0.08] via-[#0B1410]/75 to-[#0B1410]/85 backdrop-blur-md"
            >
              {hex.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={hex.logo}
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] rotate-12 object-contain opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 07: Isometric tilted frosted UI/UX & graphic studio canvas with floating tool nodes */
function UIUXDesignArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-4"
    >
      {/* Ambient radial emerald glow + soft concentric radial arcs */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,232,163,0.18),transparent_66%)]" />
      <svg viewBox="0 0 280 280" className="pointer-events-none absolute inset-0 m-auto h-full w-full opacity-35">
        <circle cx="140" cy="140" r="68" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="140" cy="140" r="102" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2 5" />
      </svg>

      {/* Perspective-Tilted Frosted UI Sheet + 3 Floating Tool Tiles */}
      <div className="relative flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <div
          className="relative w-[172px] rounded-xl border border-white/[0.14] bg-gradient-to-br from-white/[0.10] via-white/[0.04] to-transparent p-3 shadow-[0_20px_44px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md"
          style={{
            transform: "perspective(700px) rotateX(22deg) rotateZ(-14deg) rotateY(8deg)",
          }}
        >
          {/* Floating Tool Node: Top-Left (Pen Tool) */}
          <div className="absolute -top-3 -left-2.5 flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.16] bg-[#13211B]/95 text-[#10E8A3] shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
            <PenTool className="h-3.5 w-3.5" />
          </div>

          {/* Floating Tool Node: Middle-Right (Palette) */}
          <div className="absolute top-1/2 -right-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg border border-white/[0.16] bg-[#13211B]/95 text-[#F4F6F5] shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
            <Palette className="h-3.5 w-3.5" />
          </div>

          {/* Floating Tool Node: Bottom (Sliders) */}
          <div className="absolute -bottom-3 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-lg border border-[#10E8A3]/40 bg-[#0D1E17]/95 text-[#10E8A3] shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
            <Sliders className="h-3.5 w-3.5" />
          </div>

          {/* Interior Frosted UI Layout */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
            <span className="font-mono text-[8.5px] text-[#C5D0CB]">Aa · UI</span>
            <span className="h-2 w-2 rounded-sm bg-[#10E8A3]/70" />
          </div>

          <div className="mt-3 space-y-1.5 px-1 text-center">
            <div className="mx-auto h-1.5 w-16 rounded-full bg-white/25" />
            <div className="mx-auto h-1.5 w-24 rounded-full bg-white/12" />
          </div>

          <div className="mt-3.5 grid grid-cols-3 gap-1.5 pb-1">
            <div className="h-8 rounded border border-white/[0.08] bg-white/[0.04]" />
            <div className="h-8 rounded border border-[#10E8A3]/30 bg-[#10E8A3]/[0.08]" />
            <div className="h-8 rounded border border-white/[0.08] bg-white/[0.04]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServiceCardVisual({ slug }: ServiceCardVisualProps) {
  switch (slug) {
    case "artificial-intelligence-machine-learning":
      return <AIArtwork />;
    case "custom-software-development":
      return <CustomSoftwareArtwork />;
    case "web-development":
      return <WebPlatformsArtwork />;
    case "mobile-app-development":
      return <MobileAppsArtwork />;
    case "saas-product-development":
      return <SaaSArtwork />;
    case "cloud-devops":
      return <CloudDevOpsArtwork />;
    case "ui-ux-design":
      return <UIUXDesignArtwork />;
    default:
      return <CustomSoftwareArtwork />;
  }
}
