import React from "react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { PageHeader } from "@/components/PageHeader";
import { CertificateVerificationClient } from "@/components/CertificateVerificationClient";
import { findCertificateByNumber } from "@/lib/certificates";
import { isVerifyHost, mainSiteHref } from "@/lib/verifyHost";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Certificate Validation",
  description:
    "Verify official internship, industrial training, and completion certificates issued by SpaceOn Technology via certificate ID or QR verification link.",
};

export default async function VerifyCertificatePage({
  searchParams,
}: {
  searchParams: Promise<{ cert?: string }>;
}) {
  const { cert } = await searchParams;
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host");
  const onVerifySubdomain = isVerifyHost(host);
  const queryCode = cert?.trim().toUpperCase() ?? "";
  const initialCertificate = queryCode ? await findCertificateByNumber(queryCode) : null;

  return (
    <>
      <PageHeader
        eyebrow="Credential Registry"
        title="Certificate Validation"
        description="Authenticate official internship, engineering training, and program certificates issued by SpaceOn Technology."
        breadcrumbs={[
          { label: "Home", href: mainSiteHref("/", onVerifySubdomain) },
          { label: "Verify Certificate" },
        ]}
      />

      <CertificateVerificationClient
        initialQuery={queryCode}
        initialCertificate={initialCertificate}
        initialSearched={Boolean(queryCode)}
      />
    </>
  );
}
