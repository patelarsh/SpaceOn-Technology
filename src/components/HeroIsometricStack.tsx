"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ArchLayer {
  id: string;
  code: string;
  title: string;
  stack: string;
  summary: string;
  cy: number;
}

const ARCH_LAYERS: ArchLayer[] = [
  {
    id: "ai",
    code: "01",
    title: "AI & Agents",
    stack: "OpenAI · Claude · Gemini · LangChain",
    summary: "Permission-aware RAG retrieval, tool-calling agents, and structured output validation.",
    cy: 88,
  },
  {
    id: "apps",
    code: "02",
    title: "Applications & APIs",
    stack: "Next.js · React · FastAPI · Flutter",
    summary: "Type-safe web platforms, multi-tenant SaaS products, and cross-platform mobile apps.",
    cy: 168,
  },
  {
    id: "data",
    code: "03",
    title: "Data & Vector Memory",
    stack: "PostgreSQL · Redis · Qdrant",
    summary: "Row-isolated relational storage, low-latency queues, and semantic vector indexing.",
    cy: 248,
  },
  {
    id: "cloud",
    code: "04",
    title: "Cloud & Security",
    stack: "AWS · Google Cloud · Docker · K8s",
    summary: "Containerized CI/CD pipelines, role-scoped access control, and live observability.",
    cy: 328,
  },
];

const CX = 148;
const W = 124;
const H = 58;
const THICK = 18;

export function HeroIsometricStack() {
  const [activeId, setActiveId] = useState<string>("ai");
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const prefersReduced = useReducedMotion() ?? false;

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = ARCH_LAYERS.findIndex((l) => l.id === prev);
        const nextIdx = (idx + 1) % ARCH_LAYERS.length;
        return ARCH_LAYERS[nextIdx].id;
      });
    }, 2800);
    return () => clearInterval(timer);
  }, [prefersReduced, isPaused]);

  return (
    <div
      className="w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative mx-auto w-full max-w-[37.5rem] lg:ml-auto lg:mr-0">
        <svg
          viewBox="0 0 565 445"
          className="h-auto w-full overflow-visible"
          role="group"
          aria-label="SpaceOn animated four-layer software and AI system architecture"
        >
          {/* Subtle grounded shadow ellipse */}
          <ellipse cx={CX} cy={418} rx={126} ry={18} fill="#020604" fillOpacity="0.85" />

          {/* Vertical central spine datum */}
          <line
            x1={CX}
            y1={22}
            x2={CX}
            y2={414}
            stroke="rgba(155, 168, 162, 0.16)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* Ascending data signal packet connecting Cloud foundation up through AI */}
          {!prefersReduced && (
            <motion.circle
              cx={CX}
              r="3"
              fill="#10E8A3"
              initial={{ cy: 406, opacity: 0 }}
              animate={{ cy: [406, 28], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {/* Render bottom-to-top for true isometric overlap occlusion */}
          {[...ARCH_LAYERS].reverse().map((layer) => {
            const isActive = layer.id === activeId;
            const y = layer.cy;
            const liftY = isActive && !prefersReduced ? -10 : 0;

            const topFace = `${CX},${y - H} ${CX + W},${y} ${CX},${y + H} ${CX - W},${y}`;
            const leftSide = `${CX - W},${y} ${CX},${y + H} ${CX},${y + H + THICK} ${CX - W},${y + THICK}`;
            const rightSide = `${CX},${y + H} ${CX + W},${y} ${CX + W},${y + THICK} ${CX},${y + H + THICK}`;

            const iw = W * 0.72;
            const ih = H * 0.72;
            const innerFace = `${CX},${y - ih} ${CX + iw},${y} ${CX},${y + ih} ${CX - iw},${y}`;

            const leaderStartX = CX + W + 4;
            const labelX = 306;

            return (
              <motion.g
                key={layer.id}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`${layer.code} ${layer.title}: ${layer.summary}`}
                onClick={() => setActiveId(layer.id)}
                onMouseEnter={() => setActiveId(layer.id)}
                onFocus={() => {
                  setIsPaused(true);
                  setActiveId(layer.id);
                }}
                onBlur={() => setIsPaused(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(layer.id);
                  }
                }}
                animate={{ y: liftY }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                }
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#10E8A3]"
              >
                {/* Left and Right Isometric Slab Thickness */}
                <polygon
                  points={leftSide}
                  fill={isActive ? "#046A49" : "#15221C"}
                  stroke={isActive ? "#10E8A3" : "#2B4036"}
                  strokeWidth="1"
                  style={{ transition: "fill 260ms ease, stroke 260ms ease" }}
                />
                <polygon
                  points={rightSide}
                  fill={isActive ? "#034A33" : "#0B1410"}
                  stroke={isActive ? "#10E8A3" : "#2B4036"}
                  strokeWidth="1"
                  style={{ transition: "fill 260ms ease, stroke 260ms ease" }}
                />

                {/* Top Isometric Slab Face */}
                <polygon
                  points={topFace}
                  fill={isActive ? "#F4F6F5" : "#0E1713"}
                  stroke={isActive ? "#10E8A3" : "#2B4036"}
                  strokeWidth={isActive ? "1.6" : "1.1"}
                  style={{ transition: "fill 260ms ease, stroke 260ms ease" }}
                />

                {/* Inner Architectural Detail Lines */}
                <polygon
                  points={innerFace}
                  fill={isActive ? "#E6ECE9" : "#0B1410"}
                  stroke={isActive ? "#046A49" : "#1F2E27"}
                  strokeWidth="1"
                  style={{ transition: "fill 260ms ease, stroke 260ms ease" }}
                />

                {/* Distinct Technical Pattern Per Architectural Layer */}
                {layer.id === "ai" && (
                  <g
                    stroke={isActive ? "#046A49" : "#4A5852"}
                    strokeWidth="1.2"
                    fill={isActive ? "#10E8A3" : "#2B4036"}
                    style={{ transition: "stroke 260ms ease, fill 260ms ease" }}
                  >
                    <line x1={CX - 34} y1={y} x2={CX + 34} y2={y} />
                    <line x1={CX} y1={y - 16} x2={CX} y2={y + 16} />
                    <circle cx={CX} cy={y} r="4.5" />
                    <circle cx={CX - 34} cy={y} r="2.5" />
                    <circle cx={CX + 34} cy={y} r="2.5" />
                    <circle cx={CX} cy={y - 16} r="2.5" />
                    <circle cx={CX} cy={y + 16} r="2.5" />
                  </g>
                )}

                {layer.id === "apps" && (
                  <g
                    stroke={isActive ? "#046A49" : "#4A5852"}
                    strokeWidth="1.2"
                    style={{ transition: "stroke 260ms ease" }}
                  >
                    <line x1={CX - 48} y1={y - 6} x2={CX + 12} y2={y + 20} />
                    <line x1={CX - 26} y1={y - 16} x2={CX + 34} y2={y + 10} />
                    <line x1={CX - 4} y1={y - 26} x2={CX + 56} y2={y} />
                  </g>
                )}

                {layer.id === "data" && (
                  <g
                    stroke={isActive ? "#046A49" : "#4A5852"}
                    strokeWidth="1.2"
                    fill="none"
                    style={{ transition: "stroke 260ms ease" }}
                  >
                    <polygon
                      points={`${CX},${y - 20} ${CX + 44},${y} ${CX},${y + 20} ${CX - 44},${y}`}
                    />
                    <polygon
                      points={`${CX},${y - 9} ${CX + 20},${y} ${CX},${y + 9} ${CX - 20},${y}`}
                    />
                  </g>
                )}

                {layer.id === "cloud" && (
                  <g
                    stroke={isActive ? "#046A49" : "#4A5852"}
                    strokeWidth="1.2"
                    style={{ transition: "stroke 260ms ease" }}
                  >
                    <line x1={CX - 42} y1={y + 11} x2={CX + 42} y2={y - 11} />
                    <line x1={CX - 42} y1={y - 11} x2={CX + 42} y2={y + 11} />
                  </g>
                )}

                {/* Horizontal CAD Leader Trace + Clean Layer Label */}
                <line
                  x1={leaderStartX}
                  y1={y}
                  x2={labelX - 10}
                  y2={y}
                  stroke={isActive ? "#10E8A3" : "#2B4036"}
                  strokeWidth={isActive ? "1.5" : "1"}
                  style={{ transition: "stroke 260ms ease" }}
                />
                <text
                  x={labelX}
                  y={y - 4}
                  fill={isActive ? "#F4F6F5" : "#C5D0CB"}
                  fontSize="13.5"
                  fontWeight={isActive ? "600" : "500"}
                  letterSpacing="-0.015em"
                  fontFamily="var(--font-brand-sans), system-ui, sans-serif"
                >
                  {layer.code} / {layer.title}
                </text>
                <text
                  x={labelX}
                  y={y + 15}
                  fill={isActive ? "#10E8A3" : "#9BA8A2"}
                  fontSize="11.5"
                  fontWeight="400"
                  letterSpacing="-0.005em"
                  fontFamily="var(--font-brand-sans), system-ui, sans-serif"
                >
                  {layer.stack}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
