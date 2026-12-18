import type { SiteSettings } from "./types";

export interface SanitizedStudioContact {
  companyName: string;
  location: string;
  officeAddress: string;
  hasRealAddress: boolean;
  email: string;
  phone: string;
  hasRealPhone: boolean;
}

/**
 * Strips unresolved CMS template placeholder tokens so public visitors never see raw brackets.
 */
export function getStudioContactInfo(settings: SiteSettings): SanitizedStudioContact {
  const hasRealAddress =
    Boolean(settings.officeAddress) &&
    !settings.officeAddress.includes("PLACEHOLDER");
  const hasRealPhone =
    Boolean(settings.phone) &&
    !settings.phone.includes("PLACEHOLDER");

  return {
    companyName: settings.companyName,
    location: settings.location,
    officeAddress: hasRealAddress
      ? settings.officeAddress
      : `${settings.location} (Engineering Studio)`,
    hasRealAddress,
    email: settings.email,
    phone: hasRealPhone ? settings.phone : "",
    hasRealPhone,
  };
}
