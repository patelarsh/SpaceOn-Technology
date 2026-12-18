import React from "react";
import Image from "next/image";
import type { ProjectItem } from "@/lib/types";

interface ProjectMockupProps {
  project: ProjectItem;
  variant?: "default" | "featured";
  priority?: boolean;
  hideCaption?: boolean;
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

export function ProjectMockup({
  project,
  variant = "default",
  priority = false,
  hideCaption = false,
}: ProjectMockupProps) {
  const fallback = MOCKUP_MEDIA[project.mockupType] ?? MOCKUP_MEDIA.pipeline;
  const src = project.imageSrc || fallback.src;
  const alt = project.imageSrc ? `${project.title} web and software showcase` : fallback.alt;
  const caption = project.imageCaption || (project.imageSrc ? project.title : fallback.caption);
  const badgeLabel = project.isDemonstration ? "Reference Build" : "Client Delivery";

  if (variant === "featured") {
    return (
      <figure className="group flex h-full w-full items-center justify-center overflow-hidden bg-[#050C09]">
        <div className="relative aspect-video w-full overflow-hidden">
          <Image
            src={src}
            alt={alt}
            width={1920}
            height={1080}
            priority={priority}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </figure>
    );
  }

  return (
    <figure className={`group overflow-hidden bg-[#050C09] ${hideCaption ? "" : "border-b border-[#1F2E27]"}`}>
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={1920}
          height={1080}
          priority={priority}
          sizes="(min-width: 1024px) 45vw, (min-width: 768px) 50vw, 100vw"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
      {!hideCaption && (
        <figcaption className="flex items-center justify-between gap-4 border-t border-[#1F2E27] bg-[#0B1410] px-5 py-2.5">
          <span className="truncate text-xs font-medium text-[#C5D0CB]">{caption}</span>
          <span className="shrink-0 text-[11px] text-[#9BA8A2]">
            {badgeLabel}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
