import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  createCertificate,
  deleteCertificate,
  readCertificates,
  updateCertificate,
} from "@/lib/certificates";
import type { CertificateRecord } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const certificates = await readCertificates();
  return NextResponse.json({ certificates }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<CertificateRecord>;
    const certificateNumber = body.certificateNumber?.trim() ?? "";
    const recipientName = body.recipientName?.trim() ?? "";
    const role = body.role?.trim() ?? "";
    const duration = body.duration?.trim() ?? "";

    if (!certificateNumber || !recipientName || !role || !duration) {
      return NextResponse.json(
        {
          error:
            "Certificate number, recipient name, role, and duration are required.",
        },
        { status: 400 }
      );
    }

    const result = await createCertificate({
      certificateNumber,
      programType: body.programType?.trim() || "Internship",
      recipientName,
      role,
      duration,
      companyName: body.companyName?.trim() || "SpaceOn Technology",
      startDate: body.startDate?.trim(),
      endDate: body.endDate?.trim(),
      issueDate: body.issueDate?.trim() || new Date().toISOString().slice(0, 10),
      department: body.department?.trim(),
      mentorName: body.mentorName?.trim(),
      remarks: body.remarks?.trim(),
      status: body.status === "revoked" ? "revoked" : "active",
    });

    if (result.error || !result.record) {
      return NextResponse.json(
        { error: result.error || "Could not create certificate." },
        { status: 409 }
      );
    }

    revalidatePath("/verify-certificate");
    return NextResponse.json({ ok: true, certificate: result.record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid certificate payload." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      status?: CertificateRecord["status"];
    };
    if (!body.id || (body.status !== "active" && body.status !== "revoked")) {
      return NextResponse.json(
        { error: "Missing certificate id or valid status." },
        { status: 400 }
      );
    }

    const updated = await updateCertificate(body.id, { status: body.status });
    if (!updated) {
      return NextResponse.json({ error: "Certificate record not found." }, { status: 404 });
    }

    revalidatePath("/verify-certificate");
    return NextResponse.json({ ok: true, certificate: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing certificate id." }, { status: 400 });
  }

  const deleted = await deleteCertificate(id);
  if (!deleted) {
    return NextResponse.json({ error: "Certificate record not found." }, { status: 404 });
  }

  revalidatePath("/verify-certificate");
  return NextResponse.json({ ok: true });
}
