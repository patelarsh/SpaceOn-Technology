import { promises as fs } from "node:fs";
import path from "node:path";
import { INITIAL_CMS_DATA } from "./seed-data";
import type { ArticleItem, CMSDatabase, ProjectItem } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const CMS_FILE = path.join(DATA_DIR, "cms.json");

const FALLBACK_POSTER_BY_MOCKUP: Record<ProjectItem["mockupType"], string> = {
  pipeline: "/images/case-freight.jpg",
  telemetry: "/images/case-knowledge.jpg",
  commerce: "/images/case-saas.jpg",
  logistics: "/images/case-field.jpg",
};

function reconcileProjects(existing?: ProjectItem[]): ProjectItem[] {
  if (!existing || existing.length === 0) {
    return INITIAL_CMS_DATA.projects;
  }

  const seedClientProjects = INITIAL_CMS_DATA.projects.filter((p) => !p.isDemonstration);
  const seedById = new Map(INITIAL_CMS_DATA.projects.map((p) => [p.id, p]));
  const hasAnyClientWork = existing.some((p) => !p.isDemonstration);

  const enrichedExisting = existing.map((project) => {
    const seeded = seedById.get(project.id);
    const resolvedImage =
      project.imageSrc || seeded?.imageSrc || FALLBACK_POSTER_BY_MOCKUP[project.mockupType];
    const resolvedCaption = project.imageCaption || seeded?.imageCaption;
    const resolvedLogo = project.clientLogoSrc || seeded?.clientLogoSrc;
    const resolvedLiveUrl = project.liveUrl || seeded?.liveUrl;
    const resolvedModules = project.modules ?? seeded?.modules;
    return {
      ...project,
      imageSrc: resolvedImage,
      ...(resolvedCaption ? { imageCaption: resolvedCaption } : {}),
      ...(resolvedLogo ? { clientLogoSrc: resolvedLogo } : {}),
      ...(resolvedLiveUrl ? { liveUrl: resolvedLiveUrl } : {}),
      ...(resolvedModules ? { modules: resolvedModules } : {}),
    };
  });

  if (!hasAnyClientWork) {
    const existingIds = new Set(enrichedExisting.map((p) => p.id));
    const missingClientProjects = seedClientProjects.filter((p) => !existingIds.has(p.id));
    return [...missingClientProjects, ...enrichedExisting];
  }

  return enrichedExisting;
}

function reconcileArticles(existing?: ArticleItem[]): ArticleItem[] {
  if (!existing || existing.length === 0) {
    return INITIAL_CMS_DATA.articles;
  }

  const seedById = new Map(INITIAL_CMS_DATA.articles.map((a) => [a.id, a]));

  return existing.map((article) => {
    const seeded = seedById.get(article.id);
    if (!seeded) return article;

    const shouldUpgradeSections =
      article.sections.length < seeded.sections.length ||
      article.sections.every((s) => !s.bullets && !s.callout && !s.codeBlock && !s.comparisonTable);

    return {
      ...article,
      readingTime: shouldUpgradeSections ? seeded.readingTime : (article.readingTime || seeded.readingTime),
      architectureSummary: article.architectureSummary ?? seeded.architectureSummary,
      keyTakeaways: article.keyTakeaways ?? seeded.keyTakeaways,
      implementationChecklist: article.implementationChecklist ?? seeded.implementationChecklist,
      relatedPractice: article.relatedPractice ?? seeded.relatedPractice,
      sections: shouldUpgradeSections ? seeded.sections : article.sections,
    };
  });
}

async function ensureDataDir(): Promise<boolean> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    return true;
  } catch {
    return false;
  }
}

export async function readCMSData(): Promise<CMSDatabase> {
  const canWrite = await ensureDataDir();
  try {
    const raw = await fs.readFile(CMS_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<CMSDatabase>;
    const projects = reconcileProjects(parsed.projects);
    const articles = reconcileArticles(parsed.articles);
    return {
      services: parsed.services ?? INITIAL_CMS_DATA.services,
      aiSolutions: parsed.aiSolutions ?? INITIAL_CMS_DATA.aiSolutions,
      industries: parsed.industries ?? INITIAL_CMS_DATA.industries,
      projects,
      articles,
      testimonials: parsed.testimonials ?? INITIAL_CMS_DATA.testimonials,
      jobs: parsed.jobs ?? INITIAL_CMS_DATA.jobs,
      settings: {
        ...INITIAL_CMS_DATA.settings,
        ...(parsed.settings ?? {}),
        socialLinks: {
          ...INITIAL_CMS_DATA.settings.socialLinks,
          ...(parsed.settings?.socialLinks ?? {}),
        },
      },
    };
  } catch {
    if (canWrite) {
      try {
        await fs.writeFile(CMS_FILE, JSON.stringify(INITIAL_CMS_DATA, null, 2), "utf-8");
      } catch {
        // Read-only serverless filesystems cannot seed data/cms.json at runtime; fall back in memory.
      }
    }
    return INITIAL_CMS_DATA;
  }
}

export async function writeCMSData(nextData: CMSDatabase): Promise<CMSDatabase> {
  await ensureDataDir();
  await fs.writeFile(CMS_FILE, JSON.stringify(nextData, null, 2), "utf-8");
  return nextData;
}
