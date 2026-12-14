import { NextResponse } from "next/server";
import {
  getAdminCookieName,
  getAdminCookieSpec,
  isAdminAuthenticated,
  verifyPasscode,
} from "@/lib/admin-auth";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { passcode?: string };
    const passcode = String(body.passcode || "");
    if (!verifyPasscode(passcode)) {
      return NextResponse.json({ error: "Invalid admin passcode." }, { status: 401 });
    }
    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(getAdminCookieSpec());
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.delete(getAdminCookieName());
  return response;
}
