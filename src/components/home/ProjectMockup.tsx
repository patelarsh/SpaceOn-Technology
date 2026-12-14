import React from "react";
import Image from "next/image";
import type { ProjectItem } from "@/lib/types";

interface ProjectMockupProps {
  project: ProjectItem;
  variant?: "default" | "featured";
}

const MOCKUP_MEDIA: Record<
  ProjectItem["mockupType"],
  { src: string; alt: string; caption: string }
> = {
  pipeline: {
    src: "/images/case-freight.jpg",
    alt: "Dual-monitor freight operations workstation overlooking a container shipping port",
    caption: "Freight Document Extraction & Verification Console",
  },
  telemetry: {
    src: "/images/case-knowledge.jpg",
    alt: "Dark anodized laptop showing enterprise document retrieval and citation workbench",
    caption: "Permission-Aware RAG Knowledge Workspace",
  },
  commerce: {
    src: "/images/case-saas.jpg",
    alt: "Dual curved studio displays showing multi-tenant SaaS operations analytics",
    caption: "Multi-Tenant Operations & Usage Telemetry Portal",
  },
  logistics: {
    src: "/images/case-field.jpg",
    alt: "Ruggedized mobile phone and tablet inside a logistics warehouse displaying route and dispatch checklists",
    caption: "Offline-First Field Dispatch Mobile Suite",
  },
};

export function ProjectMockup({ project, variant = "default" }: ProjectMockupProps) {
  const media = MOCKUP_MEDIA[project.mockupType] ?? MOCKUP_MEDIA.pipeline;

  if (variant === "featured") {
    return (
      <figure className="group relative h-full min-h-[240px] overflow-hidden bg-[#050C09] lg:min-h-[360px]">
        <Image
          src={media.src}
          alt={media.alt}
          width={1344}
          height={756}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050C09]/90 via-[#050C09]/40 to-transparent"
        />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-6 py-4">
          <span className="text-xs font-medium text-[#E6ECE9]">{media.caption}</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="group overflow-hidden border-b border-[#1F2E27] bg-[#050C09]">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={media.src}
          alt={media.alt}
          width={1344}
          height={756}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-4 border-t border-[#1F2E27] bg-[#0B1410] px-5 py-2.5">
        <span className="text-xs font-medium text-[#C5D0CB]">{media.caption}</span>
        <span className="text-[11px] text-[#9BA8A2]">
          Reference Build
        </span>
      </figcaption>
    </figure>
  );
}
