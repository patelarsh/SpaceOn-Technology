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

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

export function normalizeHostname(hostHeader?: string | null): string {
  if (!hostHeader) return "";
  const first = hostHeader.split(",")[0].trim().toLowerCase();
  if (first.startsWith("[")) {
    const end = first.indexOf("]");
    return end !== -1 ? first.slice(0, end + 1) : first;
  }
  return first.split(":")[0];
}

export function isVerifyHost(hostHeader?: string | null): boolean {
  return VERIFY_HOSTS.has(normalizeHostname(hostHeader));
}

export function isLocalHost(hostHeader?: string | null): boolean {
  const host = normalizeHostname(hostHeader);
  return LOCAL_HOSTS.has(host) || host.endsWith(".localhost");
}

export function mainSiteHref(path: string, onVerifySubdomain: boolean): string {
  if (!onVerifySubdomain) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${MAIN_SITE_ORIGIN}${cleanPath}`;
}

export function verifySiteHref(query = "", onVerifySubdomain = false): string {
  const cleanQuery = query && !query.startsWith("?") ? `?${query}` : query;
  if (onVerifySubdomain) {
    return `/${cleanQuery}`;
  }
  return `${VERIFY_SITE_ORIGIN}/${cleanQuery}`;
}

export function routeHref(path: string, onVerifySubdomain: boolean): string {
  if (path === "/verify-certificate" || path.startsWith("/verify-certificate?")) {
    const query = path.includes("?") ? path.slice(path.indexOf("?")) : "";
    return verifySiteHref(query, onVerifySubdomain);
  }
  return mainSiteHref(path, onVerifySubdomain);
}

export function isExternalHref(href: string): boolean {
  return href.startsWith("https://") || href.startsWith("http://");
}
