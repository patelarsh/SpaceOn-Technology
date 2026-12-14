"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { RevealBlock } from "../MotionPrimitives";

interface TechEntry {
  name: string;
  logo: string;
  role: string;
}

interface StackCategory {
  id: string;
  label: string;
  summary: string;
  technologies: TechEntry[];
}

const STACK_LAYERS: StackCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    summary: "Fast, accessible web interfaces with server-first rendering and strict typing.",
    technologies: [
      { name: "React", logo: "react", role: "Interactive component architecture" },
      { name: "Next.js", logo: "nextjs", role: "App Router SSR, ISR & edge delivery" },
      { name: "TypeScript", logo: "typescript", role: "End-to-end static type safety" },
      { name: "Tailwind CSS", logo: "tailwindcss", role: "Tokenized utility design systems" },
      { name: "Vue.js", logo: "vuejs", role: "Progressive reactive web interfaces" },
      { name: "Angular", logo: "angular", role: "Structured enterprise web applications" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    summary: "High-throughput APIs, background workers, and domain business services.",
    technologies: [
      { name: "Laravel", logo: "laravel", role: "Structured PHP enterprise applications" },
      { name: "PHP", logo: "php", role: "Mature server-side web systems" },
      { name: "Node.js", logo: "nodejs", role: "Event-driven APIs & real-time services" },
      { name: "Python", logo: "python", role: "Data pipelines & AI orchestration" },
      { name: "FastAPI", logo: "fastapi", role: "Typed async ML & inference microservices" },
      { name: "Go", logo: "go", role: "Concurrent cloud APIs & microservices" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    summary: "Cross-platform frameworks and native iOS/Android stacks with hardware integration.",
    technologies: [
      { name: "Flutter", logo: "flutter", role: "Cross-platform compiled mobile apps" },
      { name: "React Native", logo: "react-native", role: "Shared JS/TS mobile experiences" },
      { name: "Swift", logo: "swift", role: "Native iOS apps & Apple platform SDKs" },
      { name: "Kotlin", logo: "kotlin", role: "Native Android & Jetpack Compose apps" },
      { name: "Android", logo: "android", role: "Device sensors, BLE & offline sync" },
      { name: "Expo", logo: "expo", role: "Managed React Native builds & OTA updates" },
    ],
  },
  {
    id: "ai",
    label: "AI",
    summary: "Foundation models, agent frameworks, and custom training runtimes.",
    technologies: [
      { name: "OpenAI", logo: "openai", role: "Reasoning, tool use & structured outputs" },
      { name: "Claude", logo: "claude", role: "Long-context coding & document synthesis" },
      { name: "Gemini", logo: "gemini", role: "Multimodal vision, audio & reasoning" },
      { name: "LangChain", logo: "langchain", role: "Orchestration, retrieval & tool chains" },
      { name: "PyTorch", logo: "pytorch", role: "Custom model training & fine-tuning" },
      { name: "TensorFlow", logo: "tensorflow", role: "Production inference & edge ML" },
    ],
  },
  {
    id: "database",
    label: "Database",
    summary: "Transactional integrity, caching layers, and semantic vector indexing.",
    technologies: [
      { name: "PostgreSQL", logo: "postgresql", role: "Primary relational & row-isolated store" },
      { name: "MySQL", logo: "mysql", role: "High-reliability transactional workloads" },
      { name: "MongoDB", logo: "mongodb", role: "Flexible document & catalog schemas" },
      { name: "Redis", logo: "redis", role: "Sub-millisecond cache & job queues" },
      {
        name: "Vector Databases",
        logo: "vector-databases",
        role: "Qdrant, Pinecone & pgvector indexes",
      },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    summary: "Containerized deployments across major cloud providers with automated CI/CD.",
    technologies: [
      { name: "AWS", logo: "aws", role: "Managed compute, storage & VPC security" },
      { name: "Google Cloud", logo: "google-cloud", role: "Cloud Run, Vertex AI & GKE workloads" },
      { name: "Azure", logo: "azure", role: "Enterprise identity & cloud hosting" },
      { name: "Docker", logo: "docker", role: "Reproducible container builds" },
      { name: "Kubernetes", logo: "kubernetes", role: "Resilient multi-service orchestration" },
    ],
  },
  {
    id: "platforms",
    label: "Platforms",
    summary: "Managed CMS, commerce storefronts, and enterprise learning portals.",
    technologies: [
      { name: "WordPress", logo: "wordpress", role: "Custom themes, plugins & headless CMS" },
      { name: "Shopify", logo: "shopify", role: "Commerce storefronts & custom apps" },
      { name: "Moodle", logo: "moodle", role: "Enterprise LMS & custom learning workflows" },
      { name: "Joomla", logo: "joomla", role: "Extensible web portals & multi-role CMS" },
    ],
  },
];

export function TechStackSection() {
  const [selectedLayer, setSelectedLayer] = useState<string>(STACK_LAYERS[0].id);
  const prefersReduced = useReducedMotion() ?? false;

  const visibleLayers = STACK_LAYERS.filter((layer) => layer.id === selectedLayer);

  return (
    <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-14 text-[#111715] sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#046A49]">
                Technology Ecosystem
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.08] text-[#111715]">
                Supported engineering stack.
              </h2>
              <p className="mt-3 text-base text-[#4A5852]">
                Production languages, runtimes, AI models, and infrastructure layers actively
                maintained by our delivery teams.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter technology stack by layer"
              className="flex flex-wrap gap-1.5 sm:w-fit sm:shrink-0 sm:gap-0 sm:overflow-hidden sm:rounded-lg sm:border sm:border-[#D3DDD8] sm:bg-[#E6ECE9]"
            >
              {STACK_LAYERS.map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedLayer === layer.id}
                  onClick={() => setSelectedLayer(layer.id)}
                  className={`min-h-[44px] min-w-[44px] whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:rounded-none sm:border-y-0 sm:border-l-0 sm:border-r sm:last:border-r-0 sm:border-[#D3DDD8] ${
                    selectedLayer === layer.id
                      ? "border-[#046A49] bg-white text-[#111715] shadow-[inset_0_-2px_0_#046A49]"
                      : "border-[#D3DDD8] bg-[#E6ECE9] text-[#4A5852] hover:bg-white/60 hover:text-[#111715] sm:bg-transparent"
                  }`}
                >
                  {layer.label}
                </button>
              ))}
            </div>
          </div>
        </RevealBlock>

        {/* Unified Hairline Matrix with Official Brand Logos */}
        <RevealBlock delay={0.08}>
          <div className="mt-10 overflow-hidden rounded-xl border border-[#D3DDD8] bg-[#D3DDD8] shadow-[0_1px_2px_rgba(17,23,21,0.04)]">
          <div className="flex flex-col gap-px">
            {visibleLayers.map((layer) => {
              const layerOrder = STACK_LAYERS.findIndex((s) => s.id === layer.id) + 1;
              return (
              <div
                key={layer.id}
                className="grid grid-cols-1 gap-px bg-[#D3DDD8] lg:grid-cols-12"
              >
                {/* Layer Summary Column */}
                <div className="lg:col-span-4 bg-[#F4F6F5] p-6">
                  <div className="flex items-center justify-between">
                    <span className="tabular-nums font-mono text-xs font-semibold text-[#046A49]">
                      0{layerOrder} · {layer.label}
                    </span>
                    <span className="tabular-nums font-mono text-[11px] text-[#4A5852]">
                      {layer.technologies.length} tools
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-medium text-[#111715]">
                    {layer.label} Systems
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5852]">{layer.summary}</p>
                </div>

                {/* Hairline 3x2 Technology Logo Matrix locked to uniform height across all tabs */}
                <motion.div
                  key={layer.id}
                  role="tabpanel"
                  initial={prefersReduced ? false : { opacity: 0.65 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="lg:col-span-8 grid grid-cols-1 gap-px bg-[#D3DDD8] sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[7.75rem_7.75rem]"
                >
                  {layer.technologies.map((tech) => (
                    <div
                      key={tech.name}
                      className="group flex items-start gap-3.5 bg-white p-5 transition-colors duration-200 hover:bg-[#F4F6F5]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D3DDD8] bg-[#F4F6F5] p-1.5 transition-all duration-200 group-hover:scale-105 group-hover:border-[#046A49]/45 group-hover:bg-white">
                        <Image
                          src={`/tech-logos/${tech.logo}.svg`}
                          alt={`${tech.name} official logo`}
                          width={28}
                          height={28}
                          unoptimized
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-display text-base font-medium text-[#111715] transition-colors group-hover:text-[#046A49]">
                          {tech.name}
                        </span>
                        <span className="mt-1 block line-clamp-2 text-xs leading-snug text-[#4A5852]">
                          {tech.role}
                        </span>
                      </div>
                    </div>
                  ))}
                  {/* Clean matte filler cells padding every desktop tab to a fixed 6-slot (3x2) matrix */}
                  {Array.from({ length: Math.max(0, 6 - layer.technologies.length) }).map(
                    (_, padIdx) => (
                      <div
                        key={`pad-${padIdx}`}
                        aria-hidden="true"
                        className="hidden bg-[#F4F6F5]/65 lg:block"
                      />
                    )
                  )}
                </motion.div>
              </div>
              );
            })}
          </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
