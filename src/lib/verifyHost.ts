export const MAIN_SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://spaceon.in"
).replace(/\/$/, "");

export const VERIFY_SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_VERIFY_CERT_ORIGIN || "https://verify-certificate.spaceon.in"
).replace(/\/$/, "");

const VERIFY_HOSTS = new Set([
  "verify-certificate.spaceon.in",
  "verifycertificate.spaceon.in",
]);

export function normalizeHostname(hostHeader?: string | null): string {
  if (!hostHeader) return "";
  return hostHeader.split(",")[0].trim().split(":")[0].toLowerCase();
}

export function isVerifyHost(hostHeader?: string | null): boolean {
  return VERIFY_HOSTS.has(normalizeHostname(hostHeader));
}

export function mainSiteHref(path: string, onVerifySubdomain: boolean): string {
  if (!onVerifySubdomain) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${MAIN_SITE_ORIGIN}${cleanPath}`;
}
