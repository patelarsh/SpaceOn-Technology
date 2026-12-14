import { cookies } from "next/headers";
import crypto from "node:crypto";

const COOKIE_NAME = "spaceon_admin_session";
const EXPECTED_PASSCODE = process.env.ADMIN_PASSCODE || "spaceon-admin-2026";

function getToken(): string {
  return crypto
    .createHmac("sha256", EXPECTED_PASSCODE)
    .update("spaceon-cms-session-v1")
    .digest("hex");
}

export function verifyPasscode(passcode: string): boolean {
  const a = Buffer.from(passcode);
  const b = Buffer.from(EXPECTED_PASSCODE);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const value = store.get(COOKIE_NAME)?.value;
  if (!value) return false;
  const expected = getToken();
  const a = Buffer.from(value);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function getAdminCookieSpec() {
  return {
    name: COOKIE_NAME,
    value: getToken(),
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 12,
  };
}

export function getAdminCookieName() {
  return COOKIE_NAME;
}
