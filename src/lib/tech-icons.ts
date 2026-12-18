import type { CaseModuleKind } from "@/components/EnterpriseIcons";

const TECH_LOGO_MAP: Record<string, { logoSrc: string; role: string }> = {
  "next.js": { logoSrc: "/tech-logos/nextjs.svg", role: "Full-Stack Framework" },
  nextjs: { logoSrc: "/tech-logos/nextjs.svg", role: "Full-Stack Framework" },
  typescript: { logoSrc: "/tech-logos/typescript.svg", role: "Type System" },
  react: { logoSrc: "/tech-logos/react.svg", role: "UI Library" },
  "react native": { logoSrc: "/tech-logos/react-native.svg", role: "Cross-Platform Mobile" },
  python: { logoSrc: "/tech-logos/python.svg", role: "Core Language" },
  fastapi: { logoSrc: "/tech-logos/fastapi.svg", role: "API Framework" },
  postgresql: { logoSrc: "/tech-logos/postgresql.svg", role: "Relational Database" },
  redis: { logoSrc: "/tech-logos/redis.svg", role: "In-Memory Store" },
  docker: { logoSrc: "/tech-logos/docker.svg", role: "Containerization" },
  aws: { logoSrc: "/tech-logos/aws.svg", role: "Cloud Infrastructure" },
  azure: { logoSrc: "/tech-logos/azure.svg", role: "Cloud Platform" },
  "google cloud": { logoSrc: "/tech-logos/google-cloud.svg", role: "Cloud Platform" },
  flutter: { logoSrc: "/tech-logos/flutter.svg", role: "Mobile SDK" },
  laravel: { logoSrc: "/tech-logos/laravel.svg", role: "Backend Framework" },
  php: { logoSrc: "/tech-logos/php.svg", role: "Server Language" },
  mysql: { logoSrc: "/tech-logos/mysql.svg", role: "Relational Database" },
  mongodb: { logoSrc: "/tech-logos/mongodb.svg", role: "Document Store" },
  "node.js": { logoSrc: "/tech-logos/nodejs.svg", role: "Runtime Environment" },
  nodejs: { logoSrc: "/tech-logos/nodejs.svg", role: "Runtime Environment" },
  tailwind: { logoSrc: "/tech-logos/tailwindcss.svg", role: "Styling System" },
  "tailwind css": { logoSrc: "/tech-logos/tailwindcss.svg", role: "Styling System" },
  gemini: { logoSrc: "/tech-logos/gemini.svg", role: "Multimodal Model" },
  openai: { logoSrc: "/tech-logos/openai.svg", role: "Foundation Model" },
  claude: { logoSrc: "/tech-logos/claude.svg", role: "Reasoning Model" },
  langchain: { logoSrc: "/tech-logos/langchain.svg", role: "Agent Orchestration" },
  "vector databases": { logoSrc: "/tech-logos/vector-databases.svg", role: "Semantic Retrieval" },
  wordpress: { logoSrc: "/tech-logos/wordpress.svg", role: "CMS Platform" },
  shopify: { logoSrc: "/tech-logos/shopify.svg", role: "Commerce Platform" },
  moodle: { logoSrc: "/tech-logos/moodle.svg", role: "LMS Platform" },
  joomla: { logoSrc: "/tech-logos/joomla.svg", role: "CMS Platform" },
  android: { logoSrc: "/tech-logos/android.svg", role: "Mobile Platform" },
  kotlin: { logoSrc: "/tech-logos/kotlin.svg", role: "Android Language" },
  swift: { logoSrc: "/tech-logos/swift.svg", role: "iOS Language" },
  kubernetes: { logoSrc: "/tech-logos/kubernetes.svg", role: "Orchestration" },
  angular: { logoSrc: "/tech-logos/angular.svg", role: "Web Framework" },
  vue: { logoSrc: "/tech-logos/vuejs.svg", role: "Web Framework" },
  "vue.js": { logoSrc: "/tech-logos/vuejs.svg", role: "Web Framework" },
  go: { logoSrc: "/tech-logos/go.svg", role: "Systems Language" },
  pytorch: { logoSrc: "/tech-logos/pytorch.svg", role: "ML Framework" },
  tensorflow: { logoSrc: "/tech-logos/tensorflow.svg", role: "ML Framework" },
  expo: { logoSrc: "/tech-logos/expo.svg", role: "Mobile Toolchain" },
};

/**
 * Resolves a technology or platform deliverable label to an official brand SVG path
 * or a SpaceOn dual-tone architectural module icon kind.
 */
export function resolveStackAsset(label: string): {
  logoSrc?: string;
  moduleKind: CaseModuleKind;
  kindLabel: string;
} {
  const normalized = label.trim().toLowerCase();
  const matched = TECH_LOGO_MAP[normalized];
  if (matched) {
    return {
      logoSrc: matched.logoSrc,
      moduleKind: "architecture",
      kindLabel: matched.role,
    };
  }
  if (normalized.includes("motion") || normalized.includes("design")) {
    return { moduleKind: "architecture", kindLabel: "Motion & UI System" };
  }
  if (normalized.includes("website")) {
    return { moduleKind: "website", kindLabel: "Web Platform" };
  }
  if (normalized.includes("crm")) {
    return { moduleKind: "crm", kindLabel: "Operations CRM" };
  }
  if (normalized.includes("erp") || normalized.includes("invoice") || normalized.includes("documentation")) {
    return { moduleKind: "erp", kindLabel: "Trade & Billing ERP" };
  }
  if (normalized.includes("social")) {
    return { moduleKind: "social", kindLabel: "Brand Collateral" };
  }
  if (normalized.includes("panel") || normalized.includes("admin") || normalized.includes("teacher")) {
    return { moduleKind: "panels", kindLabel: "Role Workspace" };
  }
  if (normalized.includes("school") || normalized.includes("management") || normalized.includes("student")) {
    return { moduleKind: "education", kindLabel: "Education ERP" };
  }
  if (normalized.includes("app")) {
    return { moduleKind: "mobile", kindLabel: "Mobile Experience" };
  }
  if (normalized.includes("multilingual") || normalized.includes("language")) {
    return { moduleKind: "language", kindLabel: "Localization" };
  }
  if (normalized.includes("map") || normalized.includes("state") || normalized.includes("district")) {
    return { moduleKind: "geo", kindLabel: "Geo Directory" };
  }
  if (normalized.includes("ist") || normalized.includes("schedule") || normalized.includes("timing")) {
    return { moduleKind: "schedule", kindLabel: "Live Schedule" };
  }
  if (normalized.includes("volunteer") || normalized.includes("khidmat")) {
    return { moduleKind: "volunteer", kindLabel: "Community Network" };
  }
  return { moduleKind: "architecture", kindLabel: "Delivered Module" };
}
