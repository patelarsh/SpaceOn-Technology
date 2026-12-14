import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { deleteInquiry, readInquiries, updateInquiryStatus } from "@/lib/inquiries";
import type { InquiryRecord } from "@/lib/types";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const items = await readInquiries();
  return NextResponse.json({ inquiries: items });
}

export async function PATCH(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  try {
    const body = (await request.json()) as { id?: string; status?: InquiryRecord["status"] };
    if (!body.id || !body.status) {
      return NextResponse.json({ error: "Missing inquiry id or status." }, { status: 400 });
    }
    const updated = await updateInquiryStatus(body.id, body.status);
    if (!updated) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, inquiry: updated });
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
    return NextResponse.json({ error: "Missing inquiry id." }, { status: 400 });
  }
  const deleted = await deleteInquiry(id);
  if (!deleted) {
    return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
