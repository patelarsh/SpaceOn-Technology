import { NextResponse } from "next/server";
import { findCertificateByNumber } from "@/lib/certificates";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code")?.trim() ?? "";

  if (!code) {
    return NextResponse.json(
      { found: false, error: "Please enter a certificate number to verify." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const certificate = await findCertificateByNumber(code);
  if (!certificate) {
    return NextResponse.json(
      {
        found: false,
        error: `No credential record found for certificate number "${code.toUpperCase()}".`,
      },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    { found: true, certificate },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
