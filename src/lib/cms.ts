import { promises as fs } from "node:fs";
import path from "node:path";
import { INITIAL_CMS_DATA } from "./seed-data";
import type { CMSDatabase } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const CMS_FILE = path.join(DATA_DIR, "cms.json");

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
    return {
      services: parsed.services ?? INITIAL_CMS_DATA.services,
      aiSolutions: parsed.aiSolutions ?? INITIAL_CMS_DATA.aiSolutions,
      industries: parsed.industries ?? INITIAL_CMS_DATA.industries,
      projects: parsed.projects ?? INITIAL_CMS_DATA.projects,
      articles: parsed.articles ?? INITIAL_CMS_DATA.articles,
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
