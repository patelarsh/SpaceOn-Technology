import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { readCMSData, writeCMSData } from "@/lib/cms";
import type { CMSDatabase } from "@/lib/types";

export async function GET() {
  const data = await readCMSData();
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<CMSDatabase>;
    const current = await readCMSData();

    const updated: CMSDatabase = {
      services: Array.isArray(body.services) ? body.services : current.services,
      aiSolutions: Array.isArray(body.aiSolutions) ? body.aiSolutions : current.aiSolutions,
      industries: Array.isArray(body.industries) ? body.industries : current.industries,
      projects: Array.isArray(body.projects) ? body.projects : current.projects,
      articles: Array.isArray(body.articles) ? body.articles : current.articles,
      testimonials: Array.isArray(body.testimonials) ? body.testimonials : current.testimonials,
      jobs: Array.isArray(body.jobs) ? body.jobs : current.jobs,
      settings: body.settings ? { ...current.settings, ...body.settings } : current.settings,
    };

    await writeCMSData(updated);
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/ai-solutions");
    revalidatePath("/industries");
    revalidatePath("/work");
    revalidatePath("/insights");
    revalidatePath("/careers");
    revalidatePath("/about");
    revalidatePath("/contact");

    return NextResponse.json({ ok: true, data: updated });
  } catch {
    return NextResponse.json({ error: "Failed to persist CMS changes." }, { status: 400 });
  }
}
