import React from "react";

interface IconProps {
  className?: string;
}

export function ServiceIcon({ slug, className = "h-6 w-6" }: { slug: string; className?: string }) {
  switch (slug) {
    case "artificial-intelligence-machine-learning":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 3L23.5 8.5V19.5L14 25L4.5 19.5V8.5L14 3Z" stroke="#F4F6F5" strokeWidth="1.5" />
          <path d="M14 9V19M9.5 11.5L18.5 16.5M18.5 11.5L9.5 16.5" stroke="#10E8A3" strokeWidth="1.5" />
          <circle cx="14" cy="14" r="2.2" fill="#10E8A3" stroke="#050C09" strokeWidth="1.1" />
        </svg>
      );
    case "custom-software-development":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="9.5" height="8" rx="1.5" stroke="#F4F6F5" strokeWidth="1.5" />
          <rect x="15" y="15.5" width="9.5" height="8" rx="1.5" stroke="#10E8A3" strokeWidth="1.5" />
          <path d="M13 8.5H19.5V15.5M15 19.5H8.5V12.5" stroke="#9BA8A2" strokeWidth="1.5" />
        </svg>
      );
    case "web-development":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="5" width="22" height="18" rx="2" stroke="#F4F6F5" strokeWidth="1.5" />
          <line x1="3" y1="10" x2="25" y2="10" stroke="#F4F6F5" strokeWidth="1.5" />
          <path d="M10.5 14L8 16.5L10.5 19M17.5 14L20 16.5L17.5 19M15 13.5L13 19.5" stroke="#10E8A3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "mobile-app-development":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="3" width="12" height="22" rx="2.5" stroke="#F4F6F5" strokeWidth="1.5" />
          <rect x="11" y="7" width="6" height="8" rx="1" stroke="#10E8A3" strokeWidth="1.4" />
          <line x1="12" y1="21" x2="16" y2="21" stroke="#9BA8A2" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "saas-product-development":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4 9L14 4L24 9L14 14L4 9Z" stroke="#10E8A3" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4 14L14 19L24 14" stroke="#F4F6F5" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4 19L14 24L24 19" stroke="#9BA8A2" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "cloud-devops":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M7.5 19.5H20.5C22.7 19.5 24.5 17.7 24.5 15.5C24.5 13.5 23 11.8 21 11.6C20.3 8.1 17.2 5.5 13.5 5.5C9.4 5.5 6 8.8 6 12.9C4.3 13.5 3.5 15 3.5 16.6C3.5 18.2 5.2 19.5 7.5 19.5Z" stroke="#F4F6F5" strokeWidth="1.5" />
          <path d="M10 23.5H18M14 19.5V23.5" stroke="#10E8A3" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="9" height="9" stroke="#F4F6F5" strokeWidth="1.5" />
          <rect x="15" y="4" width="9" height="9" stroke="#10E8A3" strokeWidth="1.5" />
          <rect x="4" y="15" width="20" height="9" stroke="#9BA8A2" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function IndustryIcon({
  slug,
  className = "h-5 w-5",
  variant = "dark",
}: {
  slug: string;
  className?: string;
  variant?: "dark" | "light";
}) {
  const strokePrimary = variant === "light" ? "#111715" : "#F4F6F5";
  const strokeAccent = variant === "light" ? "#046A49" : "#10E8A3";

  switch (slug) {
    case "healthcare":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4V20M4 12H20" stroke={strokeAccent} strokeWidth="1.8" strokeLinecap="square" />
          <rect x="3" y="3" width="18" height="18" rx="3" stroke={strokePrimary} strokeWidth="1.4" />
        </svg>
      );
    case "fintech":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 18V11M9 18V7M14 18V13M19 18V5" stroke={strokeAccent} strokeWidth="1.8" strokeLinecap="square" />
          <line x1="3" y1="20" x2="21" y2="20" stroke={strokePrimary} strokeWidth="1.4" />
        </svg>
      );
    case "ecommerce-and-retail":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 7H20L18.5 19H5.5L4 7Z" stroke={strokePrimary} strokeWidth="1.4" />
          <path d="M9 7V5.5C9 4.1 10.3 3 12 3C13.7 3 15 4.1 15 5.5V7" stroke={strokeAccent} strokeWidth="1.5" />
        </svg>
      );
    case "education":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3 9L12 4.5L21 9L12 13.5L3 9Z" stroke={strokePrimary} strokeWidth="1.4" />
          <path d="M6.5 11V16.5C6.5 18 9 19.5 12 19.5C15 19.5 17.5 18 17.5 16.5V11" stroke={strokeAccent} strokeWidth="1.4" />
        </svg>
      );
    case "logistics-and-supply-chain":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke={strokePrimary} strokeWidth="1.4" />
          <path d="M4 7.5L12 12L20 7.5M12 12V21" stroke={strokeAccent} strokeWidth="1.4" />
        </svg>
      );
    case "manufacturing":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3 20V10L9 13V10L15 13V4H21V20H3Z" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="17" y1="8" x2="19" y2="8" stroke={strokeAccent} strokeWidth="1.6" />
        </svg>
      );
    case "real-estate":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 20V7L12 3L20 7V20H4Z" stroke={strokePrimary} strokeWidth="1.4" />
          <path d="M10 20V14H14V20" stroke={strokeAccent} strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke={strokePrimary} strokeWidth="1.4" />
          <path d="M12 4V12L17.5 15.5" stroke={strokeAccent} strokeWidth="1.5" />
        </svg>
      );
  }
}

export function IsometricSectorArt({ slug, className = "h-16 w-24" }: { slug: string; className?: string }) {
  switch (slug) {
    case "healthcare":
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="63" rx="34" ry="8" fill="#020604" fillOpacity="0.65" />
          {/* Clinical diagnostic unit base */}
          <path d="M60 32L94 48L60 62L26 48L60 32Z" fill="#C5D0CB" />
          <path d="M26 48L60 62V67L26 53V48Z" fill="#4A5852" />
          <path d="M94 48L60 62V67L94 53V48Z" fill="#1F2E27" />
          {/* Sculpted upper medical bay */}
          <path d="M60 16L84 27L60 38L36 27L60 16Z" fill="#F4F6F5" />
          <path d="M36 27L60 38V50L36 39V27Z" fill="#9BA8A2" />
          <path d="M84 27L60 38V50L84 39V27Z" fill="#2B4036" />
          {/* Recessed telemetry screen on top plane */}
          <path d="M60 20L76 27.3L60 34.5L44 27.3L60 20Z" fill="#0B1410" />
          <path d="M51 27.3H55.5L58 24L61.5 30.2L63.5 27.3H69" stroke="#10E8A3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Diagnostic side slot */}
          <path d="M66 41L78 35.5V41.5L66 47V41Z" fill="#050C09" />
          <path d="M68 43L76 39.2" stroke="#10E8A3" strokeWidth="1.4" />
        </svg>
      );
    case "fintech":
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="64" rx="32" ry="7.5" fill="#020604" fillOpacity="0.65" />
          {/* Ledger plinth */}
          <path d="M26 48L60 63L94 48L60 33L26 48Z" fill="#1F2E27" stroke="#2B4036" strokeWidth="0.8" />
          {/* Tiered clearing monoliths */}
          <path d="M35 37L49 43.5V27L35 20.5V37Z" fill="#9BA8A2" />
          <path d="M49 43.5L59 38.8V22.3L49 27V43.5Z" fill="#D3DDD8" />
          <path d="M35 20.5L45 16L59 22.3L49 27L35 20.5Z" fill="#F4F6F5" />

          <path d="M51 44L66 51V15L51 8V44Z" fill="#046A49" />
          <path d="M66 51L78 45.5V9.5L66 15V51Z" fill="#10E8A3" />
          <path d="M51 8L63 2.5L78 9.5L66 15L51 8Z" fill="#D1FAE5" />

          <path d="M72 48L84 53.5V31L72 25.5V48Z" fill="#2B4036" />
          <path d="M84 53.5L92 49.8V27.3L84 31V53.5Z" fill="#4A5852" />
          <path d="M72 25.5L80 21.8L92 27.3L84 31L72 25.5Z" fill="#C5D0CB" />
        </svg>
      );
    case "ecommerce-and-retail":
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="64" rx="33" ry="7.5" fill="#020604" fillOpacity="0.65" />
          {/* Fulfillment warehouse cube */}
          <path d="M60 15L88 28L60 41L32 28L60 15Z" fill="#F4F6F5" />
          <path d="M32 28L60 41V61L32 48V28Z" fill="#9BA8A2" />
          <path d="M88 28L60 41V61L88 48V28Z" fill="#1F2E27" />
          {/* Conveyor ramp & parcel */}
          <path d="M43 22.8L73 36.8L67 39.6L37 25.6L43 22.8Z" fill="#10E8A3" />
          <path d="M67 39.6V51L73 48.2V36.8L67 39.6Z" fill="#046A49" />
          {/* Automated bay door */}
          <path d="M38 38L52 44.5V54.5L38 48V38Z" fill="#0B1410" />
          <path d="M40 41.5L50 46.2" stroke="#10E8A3" strokeWidth="1.2" />
          <path d="M40 45L50 49.7" stroke="#4A5852" strokeWidth="1.2" />
        </svg>
      );
    case "education":
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="64" rx="31" ry="7" fill="#020604" fillOpacity="0.65" />
          {/* Modular desk / cohort workspace */}
          <path d="M34 41L60 53L86 41V52L60 64L34 52V41Z" fill="#1F2E27" />
          <path d="M34 41L60 53V64L34 52V41Z" fill="#4A5852" />
          {/* Angled glass tablet slate */}
          <path d="M60 15L90 29L60 43L30 29L60 15Z" fill="#F4F6F5" />
          <path d="M60 19L81 29L60 39L39 29L60 19Z" fill="#0B1410" />
          <path d="M51 28L60 32.2L69 28" stroke="#10E8A3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Status stylus beacon */}
          <path d="M84 32V42" stroke="#10E8A3" strokeWidth="1.6" />
          <circle cx="84" cy="43" r="3" fill="#10E8A3" />
        </svg>
      );
    case "logistics-and-supply-chain":
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="64" rx="36" ry="7.5" fill="#020604" fillOpacity="0.65" />
          {/* Autonomous flatbed carrier */}
          <path d="M22 41L64 21L96 36L54 56L22 41Z" fill="#C5D0CB" />
          <path d="M22 41L54 56V62L22 47V41Z" fill="#4A5852" />
          <path d="M54 56L96 36V42L54 62V56Z" fill="#1F2E27" />
          {/* Freight container payload */}
          <path d="M34 33L60 20.5L78 29L52 41.5L34 33Z" fill="#F4F6F5" />
          <path d="M34 33L52 41.5V48.5L34 40V33Z" fill="#9BA8A2" />
          <path d="M52 41.5L78 29V36L52 48.5V41.5Z" fill="#2B4036" />
          {/* Telemetry lid module */}
          <path d="M68 23L82 29.5L70 35L56 28.5L68 23Z" fill="#10E8A3" />
          {/* Drive wheels */}
          <circle cx="38" cy="56" r="4" fill="#050C09" stroke="#10E8A3" strokeWidth="1.5" />
          <circle cx="76" cy="51" r="4" fill="#050C09" stroke="#10E8A3" strokeWidth="1.5" />
        </svg>
      );
    case "manufacturing":
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="64" rx="35" ry="7" fill="#020604" fillOpacity="0.65" />
          {/* Shop-floor gantry floor plate */}
          <path d="M24 47L60 63L96 47L60 31L24 47Z" fill="#1F2E27" stroke="#2B4036" strokeWidth="0.8" />
          {/* CNC / MES dual bays */}
          <path d="M33 34L49 41.5V22L33 14.5V34Z" fill="#9BA8A2" />
          <path d="M49 41.5L61 36V16.5L49 22V41.5Z" fill="#D3DDD8" />
          <path d="M33 14.5L45 9L61 16.5L49 22L33 14.5Z" fill="#F4F6F5" />
          {/* Inspection conveyor belt + optical sensor */}
          <path d="M56 39L78 49L90 43.5L68 33.5L56 39Z" fill="#C5D0CB" />
          <path d="M56 39L78 49V55L56 45V39Z" fill="#4A5852" />
          <path d="M78 49L90 43.5V49.5L78 55V49Z" fill="#2B4036" />
          {/* Active sensor head */}
          <path d="M68 18L76 21.8V31L68 27.2V18Z" fill="#046A49" />
          <path d="M76 21.8L83 18.5V27.7L76 31V21.8Z" fill="#10E8A3" />
          <path d="M68 18L75 14.8L83 18.5L76 21.8L68 18Z" fill="#D1FAE5" />
        </svg>
      );
    case "real-estate":
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="64" rx="33" ry="7" fill="#020604" fillOpacity="0.65" />
          {/* Spatial land parcel */}
          <path d="M25 48L60 64L95 48L60 32L25 48Z" fill="#1F2E27" stroke="#2B4036" strokeWidth="0.8" />
          {/* Architectural tower A */}
          <path d="M38 38L52 44.5V15L38 8.5V38Z" fill="#C5D0CB" />
          <path d="M52 44.5L66 38V8.5L52 15V44.5Z" fill="#F4F6F5" />
          <path d="M38 8.5L52 2L66 8.5L52 15L38 8.5Z" fill="#D3DDD8" />
          {/* Glass structural wing */}
          <path d="M60 44L72 49.5V28L60 22.5V44Z" fill="#046A49" />
          <path d="M72 49.5L84 44V22.5L72 28V49.5Z" fill="#10E8A3" />
          <path d="M60 22.5L72 17L84 22.5L72 28L60 22.5Z" fill="#D1FAE5" />
          {/* Floor grid slits */}
          <path d="M41 18L49 21.6M41 24L49 27.6M41 30L49 33.6" stroke="#1F2E27" strokeWidth="1.1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="64" rx="32" ry="7" fill="#020604" fillOpacity="0.65" />
          <path d="M60 12L88 25L60 38L32 25L60 12Z" fill="#F4F6F5" />
          <path d="M32 25L60 38V47L32 34V25Z" fill="#4A5852" />
          <path d="M88 25L60 38V47L88 34V25Z" fill="#1F2E27" />
          <path d="M60 39L88 52L60 65L32 52L60 39Z" fill="#10E8A3" fillOpacity="0.9" />
          <path d="M32 52L60 65V69L32 56V52Z" fill="#046A49" />
          <path d="M88 52L60 65V69L88 56V52Z" fill="#034E36" />
        </svg>
      );
  }
}

export function PillarIcon({ code, className = "h-5 w-5" }: { code: string; className?: string } & IconProps) {
  switch (code) {
    case "01":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#F4F6F5" strokeWidth="1.5" />
          <path d="M12 7V12L15.5 14" stroke="#10E8A3" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "02":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4" width="7" height="7" rx="1" stroke="#F4F6F5" strokeWidth="1.5" />
          <rect x="13.5" y="13" width="7" height="7" rx="1" stroke="#10E8A3" strokeWidth="1.5" />
          <path d="M10.5 7.5H17V13M7 11V16.5H13.5" stroke="#9BA8A2" strokeWidth="1.4" />
        </svg>
      );
    case "03":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5L19 6.5V12C19 16.5 15.8 19.6 12 21C8.2 19.6 5 16.5 5 12V6.5L12 3.5Z" stroke="#F4F6F5" strokeWidth="1.5" />
          <path d="M9.5 12L11.2 13.8L15 9.8" stroke="#10E8A3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "04":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 20H20" stroke="#9BA8A2" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M4.5 16.5L9.5 11.5L13.5 14.5L19.5 7.5" stroke="#F4F6F5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 7.5H19.5V11.5" stroke="#10E8A3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "05":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="5" width="16" height="14" rx="2" stroke="#F4F6F5" strokeWidth="1.5" />
          <path d="M8 10H16M8 14H13" stroke="#10E8A3" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "06":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 12A8 8 0 0 1 18.5 7.3M20 12A8 8 0 0 1 5.5 16.7" stroke="#F4F6F5" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M19 4V7.8H15.2" stroke="#10E8A3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "07":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="9" cy="12" r="4.5" stroke="#F4F6F5" strokeWidth="1.5" />
          <circle cx="15" cy="12" r="4.5" stroke="#10E8A3" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" stroke="#F4F6F5" strokeWidth="1.5" />
          <path d="M8.5 12.2L11 14.7L15.8 9.8" stroke="#10E8A3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export type CaseModuleKind =
  | "website"
  | "crm"
  | "erp"
  | "social"
  | "education"
  | "panels"
  | "mobile"
  | "geo"
  | "schedule"
  | "language"
  | "volunteer"
  | "architecture";

export function CaseModuleIcon({
  kind,
  className = "h-5 w-5",
  variant = "dark",
}: {
  kind: CaseModuleKind;
  className?: string;
  variant?: "dark" | "light";
}) {
  const strokePrimary = variant === "light" ? "#111715" : "#F4F6F5";
  const strokeAccent = variant === "light" ? "#046A49" : "#10E8A3";
  const strokeMuted = variant === "light" ? "#4A5852" : "#9BA8A2";

  switch (kind) {
    case "website":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke={strokePrimary} strokeWidth="1.5" />
          <line x1="3" y1="8.5" x2="21" y2="8.5" stroke={strokePrimary} strokeWidth="1.4" />
          <circle cx="12" cy="14" r="3.5" stroke={strokeAccent} strokeWidth="1.4" />
          <path d="M8.8 14H15.2M12 10.5C13.2 11.7 13.2 16.3 12 17.5" stroke={strokeAccent} strokeWidth="1.2" />
        </svg>
      );
    case "crm":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="7" height="6" rx="1.5" stroke={strokePrimary} strokeWidth="1.5" />
          <rect x="13.5" y="4.5" width="7" height="6" rx="1.5" stroke={strokeAccent} strokeWidth="1.5" />
          <rect x="8.5" y="14" width="7" height="5.5" rx="1.5" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M10.5 7.5H13.5M7 10.5V16.75H8.5M17 10.5V16.75H15.5" stroke={strokeMuted} strokeWidth="1.4" />
        </svg>
      );
    case "erp":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6 3.5H14.5L18.5 7.5V20.5H6V3.5Z" stroke={strokePrimary} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M14.5 3.5V7.5H18.5" stroke={strokePrimary} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M9 11.5H15.5M9 14.75H15.5M9 18H12.5" stroke={strokeAccent} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "social":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="17.5" cy="6.5" r="2.5" stroke={strokeAccent} strokeWidth="1.5" />
          <circle cx="6.5" cy="12" r="2.5" stroke={strokePrimary} strokeWidth="1.5" />
          <circle cx="17.5" cy="17.5" r="2.5" stroke={strokeAccent} strokeWidth="1.5" />
          <path d="M8.8 10.9L15.2 7.6M8.8 13.1L15.2 16.4" stroke={strokeMuted} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "education":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3 9L12 4.5L21 9L12 13.5L3 9Z" stroke={strokePrimary} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M6.5 11V16.5C6.5 18 9 19.5 12 19.5C15 19.5 17.5 18 17.5 16.5V11" stroke={strokeAccent} strokeWidth="1.5" />
          <line x1="20" y1="9.5" x2="20" y2="15" stroke={strokeMuted} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "panels":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="16" rx="2" stroke={strokePrimary} strokeWidth="1.5" />
          <line x1="9" y1="4" x2="9" y2="20" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="9" y1="10.5" x2="20.5" y2="10.5" stroke={strokeAccent} strokeWidth="1.5" />
          <circle cx="6.25" cy="8" r="1" fill={strokeAccent} />
          <circle cx="6.25" cy="12" r="1" fill={strokeMuted} />
          <circle cx="6.25" cy="16" r="1" fill={strokeMuted} />
        </svg>
      );
    case "mobile":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="6.5" y="3" width="11" height="18" rx="2.2" stroke={strokePrimary} strokeWidth="1.5" />
          <rect x="9" y="6.5" width="6" height="7" rx="1" stroke={strokeAccent} strokeWidth="1.4" />
          <line x1="10.2" y1="17.5" x2="13.8" y2="17.5" stroke={strokeMuted} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "geo":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 20.5C12 20.5 18 15.1 18 10.2C18 6.9 15.3 4.2 12 4.2C8.7 4.2 6 6.9 6 10.2C6 15.1 12 20.5 12 20.5Z" stroke={strokePrimary} strokeWidth="1.5" />
          <circle cx="12" cy="10.2" r="2.3" stroke={strokeAccent} strokeWidth="1.5" />
        </svg>
      );
    case "schedule":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12.5" r="7.5" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M12 8.2V12.5L15 14.3" stroke={strokeAccent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="9" y1="3" x2="15" y2="3" stroke={strokeMuted} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "language":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="9.5" height="9" rx="1.5" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M6.2 10.8L8.2 6.8L10.2 10.8M6.9 9.5H9.5" stroke={strokeAccent} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="11" y="10.5" width="9.5" height="9" rx="1.5" stroke={strokeAccent} strokeWidth="1.5" />
          <path d="M14 15H17.5M15.75 13V17" stroke={strokePrimary} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "volunteer":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="9" cy="8.5" r="2.75" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M4.2 18.5C4.2 15.8 6.3 13.8 9 13.8C11.7 13.8 13.8 15.8 13.8 18.5" stroke={strokePrimary} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="16.5" cy="9.5" r="2.2" stroke={strokeAccent} strokeWidth="1.4" />
          <path d="M15.5 14.3C17.8 14.6 19.8 16.3 19.8 18.5" stroke={strokeAccent} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 8.5L12 4.5L20 8.5L12 12.5L4 8.5Z" stroke={strokeAccent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4 12.8L12 16.8L20 12.8" stroke={strokePrimary} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4 16.8L12 20.8L20 16.8" stroke={strokeMuted} strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
  }
}
