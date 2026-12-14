import { NextResponse } from "next/server";
import path from "node:path";
import crypto from "node:crypto";
import { promises as fs } from "node:fs";
import { appendInquiry, UPLOADS_DIR } from "@/lib/inquiries";
import type { InquiryRecord } from "@/lib/types";

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx", ".txt", ".png", ".jpg", ".jpeg", ".webp"]);

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let fullName = "";
    let email = "";
    let companyName = "";
    let phone = "";
    let requiredServices: string[] = [];
    let budgetRange = "";
    let timeline = "";
    let description = "";
    let type: "project" | "career" = "project";
    let jobTitle = "";
    let honeypot = "";
    let attachmentName: string | undefined;
    let attachmentPath: string | undefined;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      honeypot = String(formData.get("website") || "").trim();
      fullName = String(formData.get("fullName") || "").trim();
      email = String(formData.get("email") || "").trim();
      companyName = String(formData.get("companyName") || "").trim();
      phone = String(formData.get("phone") || "").trim();
      budgetRange = String(formData.get("budgetRange") || "").trim();
      timeline = String(formData.get("timeline") || "").trim();
      description = String(formData.get("description") || "").trim();
      type = formData.get("type") === "career" ? "career" : "project";
      jobTitle = String(formData.get("jobTitle") || "").trim();

      const servicesRaw = formData.getAll("requiredServices");
      requiredServices = servicesRaw
        .map((s) => String(s).trim())
        .filter(Boolean);

      const maybeFile = formData.get("attachment");
      if (maybeFile instanceof File && maybeFile.size > 0) {
        if (maybeFile.size > MAX_FILE_BYTES) {
          return NextResponse.json(
            { error: "Attachment exceeds the 5 MB size limit." },
            { status: 400 }
          );
        }
        const ext = path.extname(maybeFile.name).toLowerCase();
        if (!ALLOWED_EXTENSIONS.has(ext)) {
          return NextResponse.json(
            { error: "Unsupported file format. Please upload PDF, DOC/DOCX, TXT, PNG, JPG, or WEBP." },
            { status: 400 }
          );
        }
        await fs.mkdir(UPLOADS_DIR, { recursive: true });
        const safeBase = path
          .basename(maybeFile.name, ext)
          .replace(/[^a-zA-Z0-9_-]/g, "_")
          .slice(0, 48);
        const storedName = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}-${safeBase}${ext}`;
        const buffer = Buffer.from(await maybeFile.arrayBuffer());
        await fs.writeFile(path.join(UPLOADS_DIR, storedName), buffer);
        attachmentName = maybeFile.name;
        attachmentPath = storedName;
      }
    } else {
      const body = (await request.json()) as Record<string, unknown>;
      honeypot = String(body.website || "").trim();
      fullName = String(body.fullName || "").trim();
      email = String(body.email || "").trim();
      companyName = String(body.companyName || "").trim();
      phone = String(body.phone || "").trim();
      budgetRange = String(body.budgetRange || "").trim();
      timeline = String(body.timeline || "").trim();
      description = String(body.description || "").trim();
      type = body.type === "career" ? "career" : "project";
      jobTitle = String(body.jobTitle || "").trim();
      requiredServices = Array.isArray(body.requiredServices)
        ? body.requiredServices.map((s) => String(s).trim()).filter(Boolean)
        : [];
    }

    // Silent drop for spam bots filling hidden honeypot field
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true, id: "accepted" }, { status: 201 });
    }

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    if (description.length < 15) {
      return NextResponse.json(
        { error: "Please provide at least 15 characters describing your project or inquiry." },
        { status: 400 }
      );
    }

    const record: InquiryRecord = {
      id: `inq_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`,
      type,
      fullName,
      email,
      companyName: companyName || "Not specified",
      phone: phone || "Not provided",
      requiredServices: requiredServices.length > 0 ? requiredServices : ["General Consultation"],
      budgetRange: budgetRange || "To be discussed",
      timeline: timeline || "Flexible",
      description,
      jobTitle: jobTitle || undefined,
      attachmentName,
      attachmentPath,
      status: "new",
      createdAt: new Date().toISOString(),
    };

    await appendInquiry(record);

    return NextResponse.json(
      {
        ok: true,
        id: record.id,
        message: "Your brief has been recorded. Our engineering team in Ahmedabad will respond shortly.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Inquiry submission failed:", error);
    return NextResponse.json(
      { error: "Unable to process your submission right now. Please try again." },
      { status: 500 }
    );
  }
}
