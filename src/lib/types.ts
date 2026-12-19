export interface ServiceItem {
  id: string;
  slug: string;
  order: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  engagementFormat: string;
  idealFor: string;
  architectureFocus: string[];
}

export interface AISolutionItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  pipelineInput: string;
  pipelineProcess: string;
  pipelineOutcome: string;
  guardrails: string[];
  supportedModels: string[];
}

export interface IndustryItem {
  id: string;
  slug: string;
  name: string;
  sectorCode: string;
  summary: string;
  operationalChallenges: string[];
  solutionsBuilt: string[];
  aiUseCases: string[];
}

export interface ProjectModule {
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  isDemonstration: boolean;
  clientLabel: string;
  summary: string;
  challenge: string;
  technicalSolution: string;
  techStack: string[];
  targetOutcomes: string[];
  mockupType: "telemetry" | "pipeline" | "commerce" | "logistics";
  imageSrc?: string;
  imageCaption?: string;
  clientLogoSrc?: string;
  liveUrl?: string;
  modules?: ProjectModule[];
}

export interface ArticleComparisonTable {
  caption: string;
  columns: [string, string, string];
  rows: [string, string, string][];
}

export interface ArticleSection {
  heading: string;
  summary?: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
  codeBlock?: {
    title: string;
    code: string;
  };
  comparisonTable?: ArticleComparisonTable;
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category:
    | "Artificial Intelligence"
    | "Software Engineering"
    | "Emerging Technologies"
    | "Business Automation"
    | "Digital Transformation"
    | "Product Development";
  excerpt: string;
  readingTime: string;
  authorName: string;
  authorRole: string;
  publishedAt: string;
  keyTakeaways?: string[];
  architectureSummary?: string;
  implementationChecklist?: string[];
  relatedPractice?: {
    label: string;
    href: string;
  };
  sections: ArticleSection[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  companyName: string;
  verified: boolean;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  summary: string;
  requirements: string[];
  isOpen: boolean;
}

export interface SiteSettings {
  companyName: string;
  location: string;
  officeAddress: string;
  email: string;
  phone: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroDescription: string;
  seoTitleSuffix: string;
  seoDefaultDescription: string;
  socialLinks: {
    linkedin: string;
    github: string;
    x: string;
  };
}

export interface CMSDatabase {
  services: ServiceItem[];
  aiSolutions: AISolutionItem[];
  industries: IndustryItem[];
  projects: ProjectItem[];
  articles: ArticleItem[];
  testimonials: TestimonialItem[];
  jobs: JobOpening[];
  settings: SiteSettings;
}

export interface InquiryRecord {
  id: string;
  type: "project" | "career";
  fullName: string;
  email: string;
  companyName: string;
  phone: string;
  requiredServices: string[];
  budgetRange: string;
  timeline: string;
  description: string;
  jobTitle?: string;
  attachmentName?: string;
  attachmentPath?: string;
  status: "new" | "reviewing" | "scheduled" | "archived";
  createdAt: string;
}

export interface CertificateRecord {
  id: string;
  certificateNumber: string;
  programType: string;
  recipientName: string;
  role: string;
  duration: string;
  companyName: string;
  startDate?: string;
  endDate?: string;
  issueDate: string;
  department?: string;
  mentorName?: string;
  remarks?: string;
  status: "active" | "revoked";
  isSample?: boolean;
  createdAt: string;
}
