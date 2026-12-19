"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  FileBadge2,
  Printer,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import type { CertificateRecord } from "@/lib/types";
import { CertificateQrCode, buildVerifyPath } from "@/components/CertificateQrCode";

const VERIFY_HOSTS = new Set([
  "verify-certificate.spaceon.in",
  "verifycertificate.spaceon.in",
]);

function isVerifyHostname(): boolean {
  return VERIFY_HOSTS.has(window.location.hostname);
}

interface CertificateVerificationClientProps {
  initialQuery: string;
  initialCertificate: CertificateRecord | null;
  initialSearched: boolean;
}

export function CertificateVerificationClient({
  initialQuery,
  initialCertificate,
  initialSearched,
}: CertificateVerificationClientProps) {
  const [inputCode, setInputCode] = useState(initialQuery);
  const [certificate, setCertificate] = useState<CertificateRecord | null>(initialCertificate);
  const [hasSearched, setHasSearched] = useState(initialSearched);
  const [lastQueriedCode, setLastQueriedCode] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(
    initialSearched && !initialCertificate && initialQuery
      ? `No credential record found for certificate number "${initialQuery.toUpperCase()}".`
      : ""
  );

  const performLookup = async (rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) {
      setHasSearched(false);
      setCertificate(null);
      setLastQueriedCode("");
      setErrorMsg("Please enter a valid certificate number (for example, SOT-DEMO-2026-01).");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setLastQueriedCode(clean);
    setHasSearched(true);

    try {
      const res = await fetch(`/api/certificates/verify?code=${encodeURIComponent(clean)}`, {
        cache: "no-store",
      });
      const data = (await res.json()) as {
        found?: boolean;
        certificate?: CertificateRecord;
        error?: string;
      };

      if (res.ok && data.found && data.certificate) {
        setCertificate(data.certificate);
        setErrorMsg("");
        const onVerifyHost = isVerifyHostname();
        window.history.replaceState(
          null,
          "",
          onVerifyHost
            ? `/?cert=${encodeURIComponent(data.certificate.certificateNumber)}`
            : buildVerifyPath(data.certificate.certificateNumber)
        );
      } else {
        setCertificate(null);
        setErrorMsg(
          data.error || `No credential record found for certificate number "${clean}".`
        );
        const onVerifyHost = isVerifyHostname();
        window.history.replaceState(
          null,
          "",
          onVerifyHost ? `/?cert=${encodeURIComponent(clean)}` : buildVerifyPath(clean)
        );
      }
    } catch {
      setCertificate(null);
      setErrorMsg("Unable to reach the verification registry right now. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void performLookup(inputCode);
  };

  const handleReset = () => {
    setInputCode("");
    setCertificate(null);
    setHasSearched(false);
    setLastQueriedCode("");
    setErrorMsg("");
    const onVerifyHost = isVerifyHostname();
    window.history.replaceState(null, "", onVerifyHost ? "/" : "/verify-certificate");
  };

  const handleTrySample = () => {
    const sampleCode = "SOT-DEMO-2026-01";
    setInputCode(sampleCode);
    void performLookup(sampleCode);
  };

  const isRevoked = certificate?.status === "revoked";

  return (
    <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-12 text-[#111715] sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Lookup Toolbar Card */}
        <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6 shadow-[0_1px_2px_rgba(17,23,21,0.04)] sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[#046A49]">
                Official Registry Lookup
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.02em] text-[#111715]">
                Enter Certificate Number
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                Verify internships, industrial training programs, and project credentials issued by
                SpaceOn Technology. Scan the QR code on the document or enter the certificate ID
                below.
              </p>
            </div>

            <button
              type="button"
              onClick={handleTrySample}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg border border-[#D3DDD8] bg-[#EDF2EF] px-3.5 py-2 text-xs font-medium text-[#046A49] transition-colors hover:border-[#046A49] hover:bg-[#E2EBE6] lg:self-end"
            >
              <FileBadge2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Try Sample ID: SOT-DEMO-2026-01</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6">
            <label
              htmlFor="certificate-number-input"
              className="block text-xs font-medium text-[#35423D]"
            >
              Certificate ID / Number
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A5852]"
                  aria-hidden="true"
                />
                <input
                  id="certificate-number-input"
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="Enter certificate number (e.g. SOT-INT-2026-001)"
                  autoComplete="off"
                  spellCheck={false}
                  className="min-h-[48px] w-full rounded-xl border border-[#D3DDD8] bg-[#F4F6F5] pr-11 pl-10 font-mono text-sm uppercase text-[#111715] placeholder:normal-case placeholder:font-sans placeholder:text-[#4A5852]/70 focus:border-[#046A49] focus:bg-white"
                />
                {inputCode && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Clear certificate number"
                    className="absolute top-1/2 right-1.5 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-[#4A5852] hover:bg-[#E6ECE9] hover:text-[#111715]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#046A49] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#058259] disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{loading ? "Checking Registry..." : "Verify Certificate"}</span>
              </button>
            </div>
          </form>

          {errorMsg && !loading && !certificate && (
            <div
              role="alert"
              className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-5 text-red-950 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-semibold text-red-950">
                    Certificate Not Verified
                  </p>
                  <p className="mt-1 text-sm text-red-900">{errorMsg}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-900 transition-colors hover:bg-red-100"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div
            role="status"
            className="mt-8 rounded-2xl border border-[#D3DDD8] bg-white p-10 text-center"
          >
            <p className="font-mono text-xs font-medium text-[#046A49]">
              QUERYING CREDENTIAL REGISTRY...
            </p>
            <p className="mt-2 text-sm text-[#4A5852]">
              Validating certificate <span className="font-mono font-semibold">{lastQueriedCode}</span>
            </p>
          </div>
        )}

        {/* Idle / First-Run Empty State */}
        {!loading && !hasSearched && !certificate && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6">
              <p className="font-mono text-xs font-semibold text-[#046A49]">01 / LOOKUP</p>
              <h3 className="mt-2 font-display text-lg font-medium text-[#111715]">
                Instant ID Verification
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                Type the unique certificate number printed at the bottom or top right of any
                SpaceOn Technology internship or training document.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6">
              <p className="font-mono text-xs font-semibold text-[#046A49]">02 / QR SCAN</p>
              <h3 className="mt-2 font-display text-lg font-medium text-[#111715]">
                Direct QR Deep Links
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                Scanning the QR code on an issued certificate opens this validation registry
                pre-loaded with the holder&apos;s verified credential details.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6">
              <p className="font-mono text-xs font-semibold text-[#046A49]">03 / EMPLOYERS</p>
              <h3 className="mt-2 font-display text-lg font-medium text-[#111715]">
                Confirm Role &amp; Duration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                Universities and hiring teams can confirm recipient name, internship track, exact
                duration, issuing company, and active validity status.
              </p>
            </div>
          </div>
        )}

        {/* Verified Credential Dossier */}
        {!loading && certificate && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Primary Credential Details Sheet */}
            <div className="overflow-hidden rounded-2xl border border-[#D3DDD8] bg-white shadow-[0_2px_6px_rgba(17,23,21,0.05)] lg:col-span-8">
              {/* Top Verification Banner */}
              <div
                className={`flex flex-wrap items-center justify-between gap-4 border-b px-6 py-5 sm:px-8 ${
                  isRevoked
                    ? "border-red-200 bg-red-50 text-red-950"
                    : "border-[#1F2E27] bg-[#050C09] text-[#F4F6F5]"
                }`}
              >
                <div className="flex items-center gap-3">
                  {isRevoked ? (
                    <AlertTriangle className="h-6 w-6 shrink-0 text-red-700" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-[#10E8A3]" aria-hidden="true" />
                  )}
                  <div>
                    <p
                      className={`font-mono text-xs font-semibold uppercase tracking-wide ${
                        isRevoked ? "text-red-800" : "text-[#10E8A3]"
                      }`}
                    >
                      {isRevoked
                        ? "Credential Status: Revoked"
                        : certificate.isSample
                          ? "Sample Reference Record (Demo)"
                          : "Verified Authentic Credential"}
                    </p>
                    <p
                      className={`mt-0.5 text-xs ${
                        isRevoked ? "text-red-900" : "text-[#C5D0CB]"
                      }`}
                    >
                      Issued by {certificate.companyName}
                    </p>
                  </div>
                </div>

                <span
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tracking-wider ${
                    isRevoked
                      ? "border-red-300 bg-white text-red-900"
                      : "border-[#2B4036] bg-[#0B1410] text-[#F4F6F5]"
                  }`}
                >
                  {certificate.certificateNumber}
                </span>
              </div>

              {/* Recipient Headline */}
              <div className="border-b border-[#E6ECE9] px-6 py-7 sm:px-8">
                <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[#046A49]">
                  {certificate.programType} Credential
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium tracking-[-0.025em] text-[#111715]">
                  {certificate.recipientName}
                </h3>
                <p className="mt-1.5 text-base font-medium text-[#35423D]">{certificate.role}</p>

                {certificate.isSample && (
                  <p className="mt-4 rounded-lg border border-[#D3DDD8] bg-[#EDF2EF] px-3.5 py-2.5 text-xs leading-relaxed text-[#283530]">
                    Note: This is a built-in demonstration record (<code className="font-mono">SOT-DEMO-2026-01</code>) for testing verification behavior. Official student &amp; intern records added through the CMS Admin Console appear with live active status.
                  </p>
                )}
              </div>

              {/* Structured Metadata Grid */}
              <dl className="grid grid-cols-1 divide-y divide-[#E6ECE9] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="p-6 sm:border-b sm:border-[#E6ECE9]">
                  <dt className="flex items-center gap-2 text-xs font-medium text-[#4A5852]">
                    <Award className="h-4 w-4 text-[#046A49]" aria-hidden="true" />
                    <span>Program Type</span>
                  </dt>
                  <dd className="mt-2 font-display text-base font-medium text-[#111715]">
                    {certificate.programType}
                  </dd>
                </div>

                <div className="p-6 sm:border-b sm:border-[#E6ECE9]">
                  <dt className="flex items-center gap-2 text-xs font-medium text-[#4A5852]">
                    <Building2 className="h-4 w-4 text-[#046A49]" aria-hidden="true" />
                    <span>Company Name</span>
                  </dt>
                  <dd className="mt-2 font-display text-base font-medium text-[#111715]">
                    {certificate.companyName}
                  </dd>
                </div>

                <div className="p-6 sm:border-b sm:border-[#E6ECE9]">
                  <dt className="flex items-center gap-2 text-xs font-medium text-[#4A5852]">
                    <Clock className="h-4 w-4 text-[#046A49]" aria-hidden="true" />
                    <span>Duration</span>
                  </dt>
                  <dd className="mt-2 font-display text-base font-medium text-[#111715]">
                    {certificate.duration}
                  </dd>
                </div>

                <div className="p-6 sm:border-b sm:border-[#E6ECE9]">
                  <dt className="flex items-center gap-2 text-xs font-medium text-[#4A5852]">
                    <Calendar className="h-4 w-4 text-[#046A49]" aria-hidden="true" />
                    <span>Issue Date</span>
                  </dt>
                  <dd className="mt-2 font-mono text-sm font-medium tabular-nums text-[#111715]">
                    {certificate.issueDate}
                  </dd>
                </div>

                {(certificate.startDate || certificate.endDate) && (
                  <div className="p-6 sm:border-b sm:border-[#E6ECE9]">
                    <dt className="text-xs font-medium text-[#4A5852]">Engagement Period</dt>
                    <dd className="mt-2 font-mono text-sm font-medium tabular-nums text-[#111715]">
                      {certificate.startDate || "N/A"} to {certificate.endDate || "Present"}
                    </dd>
                  </div>
                )}

                {certificate.department && (
                  <div className="p-6 sm:border-b sm:border-[#E6ECE9]">
                    <dt className="text-xs font-medium text-[#4A5852]">Division / Department</dt>
                    <dd className="mt-2 text-sm font-medium text-[#111715]">
                      {certificate.department}
                    </dd>
                  </div>
                )}

                {certificate.mentorName && (
                  <div className="p-6 sm:col-span-2">
                    <dt className="flex items-center gap-2 text-xs font-medium text-[#4A5852]">
                      <UserCheck className="h-4 w-4 text-[#046A49]" aria-hidden="true" />
                      <span>Authorized Signatory / Lead Mentor</span>
                    </dt>
                    <dd className="mt-2 text-sm font-medium text-[#111715]">
                      {certificate.mentorName}
                    </dd>
                  </div>
                )}
              </dl>

              {certificate.remarks && (
                <div className="border-t border-[#E6ECE9] bg-[#F4F6F5]/70 px-6 py-5 sm:px-8">
                  <p className="text-xs font-semibold text-[#046A49]">Program Summary &amp; Notes</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#283530]">
                    {certificate.remarks}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECE9] px-6 py-4 sm:px-8">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D3DDD8] bg-[#F4F6F5] px-4 py-2 text-xs font-semibold text-[#111715] transition-colors hover:border-[#046A49] hover:text-[#046A49]"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print Verification Record</span>
                </button>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center text-xs font-medium text-[#4A5852] underline decoration-[#D3DDD8] underline-offset-4 hover:text-[#046A49]"
                >
                  Need manual registrar confirmation? Contact SpaceOn
                </Link>
              </div>
            </div>

            {/* Right Rail: Live QR Code & Verification Link */}
            <aside className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6 text-[#F4F6F5] lg:col-span-4 lg:self-start">
              <p className="text-xs font-medium text-[#10E8A3]">Digital Proof &amp; QR Code</p>
              <h3 className="mt-1.5 font-display text-lg font-medium text-[#F4F6F5]">
                Scan or Share Verification
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9BA8A2]">
                Anyone scanning this QR code or opening the link lands directly on this verified{" "}
                <span className="font-mono text-[#F4F6F5]">{certificate.certificateNumber}</span>{" "}
                credential record.
              </p>

              <div className="mt-5">
                <CertificateQrCode
                  certificateNumber={certificate.certificateNumber}
                  size={176}
                  darkSurface={true}
                  showActions={true}
                />
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
