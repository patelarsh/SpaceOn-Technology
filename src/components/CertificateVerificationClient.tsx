"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  FileBadge2,
  Printer,
  Search,
  ShieldAlert,
  ShieldCheck,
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

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatCredentialDate(raw?: string): string {
  if (!raw) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) return raw;
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const day = match[3];
  const month = MONTHS[monthIdx];
  if (!month) return raw;
  return `${day} ${month} ${year}`;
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
    <section className="border-b border-[#D3DDD8] bg-[#F4F6F5] py-10 text-[#111715] sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Lookup Bar: Spacious guidance when idle, sleek single-row bar once a certificate is shown */}
        <div
          className={`rounded-2xl bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)] print:hidden ${
            certificate ? "p-4 sm:p-5" : "p-6 sm:p-8"
          }`}
        >
          {!certificate && (
            <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-[#046A49]">Credential Registry</p>
                <h2 className="mt-1 font-display text-2xl font-medium tracking-[-0.024em] text-[#111715]">
                  Enter Certificate Number
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A5852]">
                  Verify internships, industrial training programs, and project credentials issued
                  by SpaceOn Technology.
                </p>
              </div>

              <button
                type="button"
                onClick={handleTrySample}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg border border-[#D3DDD8] bg-[#F4F6F5] px-3.5 py-2 text-xs font-medium text-[#046A49] transition-colors hover:border-[#046A49] hover:bg-[#EDF2EF] lg:self-end"
              >
                <FileBadge2 className="h-4 w-4 shrink-0 text-[#046A49]" aria-hidden="true" />
                <span className="text-[#046A49]">Try Sample ID: SOT-DEMO-2026-01</span>
              </button>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className={
              certificate
                ? "flex flex-col gap-3 md:flex-row md:items-center"
                : "flex flex-col gap-3 sm:flex-row sm:items-end"
            }
          >
            <div className="flex-1">
              <label
                htmlFor="certificate-number-input"
                className={
                  certificate
                    ? "sr-only"
                    : "mb-1.5 block text-xs font-medium text-[#35423D]"
                }
              >
                Certificate Number
              </label>
              <div className="relative">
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
                  className="min-h-[46px] w-full rounded-xl border border-[#D3DDD8] bg-[#F4F6F5] pr-11 pl-10 font-sans text-sm font-medium tracking-[0.02em] uppercase text-[#111715] placeholder:font-normal placeholder:tracking-normal placeholder:normal-case placeholder:text-[#4A5852]/75 focus:border-[#046A49] focus:bg-white"
                />
                {inputCode && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Clear certificate number"
                    className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#4A5852] hover:bg-[#E6ECE9] hover:text-[#111715]"
                  >
                    <X className="h-4 w-4 text-[#4A5852]" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#046A49] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#058259] disabled:opacity-60"
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              <span className="text-white">
                {loading ? "Checking Registry..." : "Verify Certificate"}
              </span>
            </button>
          </form>

          {errorMsg && !loading && !certificate && (
            <div
              role="alert"
              className="mt-5 flex flex-col items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-5 text-red-950 sm:flex-row sm:items-center"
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
                <span className="text-red-900">Clear Search</span>
              </button>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div
            role="status"
            className="mt-8 rounded-2xl bg-white p-10 text-center shadow-[0_1px_2px_rgba(17,23,21,0.04)]"
          >
            <p className="text-xs font-medium text-[#046A49]">Checking Credential Registry...</p>
            <p className="mt-2 text-sm text-[#4A5852]">
              Validating certificate{" "}
              <span className="font-display font-semibold tabular-nums text-[#111715]">
                {lastQueriedCode}
              </span>
            </p>
          </div>
        )}

        {/* Idle / First-Run Empty State */}
        {!loading && !hasSearched && !certificate && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(17,23,21,0.04)]">
              <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                01
              </span>
              <h3 className="mt-2 font-display text-lg font-medium tracking-[-0.02em] text-[#111715]">
                Instant ID Verification
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                Enter the unique certificate number printed on any SpaceOn Technology internship or
                training certificate.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(17,23,21,0.04)]">
              <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                02
              </span>
              <h3 className="mt-2 font-display text-lg font-medium tracking-[-0.02em] text-[#111715]">
                Direct QR Deep Links
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                Scanning the QR code on an issued certificate opens this validation page
                pre-loaded with verified details.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(17,23,21,0.04)]">
              <span className="font-display text-sm font-semibold tabular-nums text-[#046A49]">
                03
              </span>
              <h3 className="mt-2 font-display text-lg font-medium tracking-[-0.02em] text-[#111715]">
                Confirm Role &amp; Duration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                Academic institutions and hiring teams can confirm candidate name, track, duration,
                and active registry status.
              </p>
            </div>
          </div>
        )}

        {/* Verified Credential Dossier: Equal-height aligned monograph sheet + dark proof rail */}
        {!loading && certificate && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            {/* Primary Credential Details Sheet (Clean White Editorial Monograph matching /about & /work) */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)] lg:col-span-8">
              <div>
                {/* Calm Status & Certificate ID Header Bar */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4 sm:px-8 ${
                    isRevoked
                      ? "border-red-200 bg-red-50 text-red-950"
                      : "border-[#E6ECE9] bg-[#F4F6F5]/65 text-[#111715]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {isRevoked ? (
                      <AlertTriangle
                        className="h-4.5 w-4.5 shrink-0 text-red-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        className="h-4.5 w-4.5 shrink-0 text-[#046A49]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        isRevoked ? "text-red-900" : "text-[#111715]"
                      }`}
                    >
                      {isRevoked
                        ? "Credential Status: Revoked"
                        : certificate.isSample
                          ? "Sample Demonstration Record"
                          : "Verified Credential"}
                    </span>
                  </div>

                  <span
                    className={`rounded-lg border px-3 py-1 font-display text-xs font-semibold tabular-nums tracking-[0.02em] ${
                      isRevoked
                        ? "border-red-300 bg-white text-red-900"
                        : "border-[#D3DDD8] bg-white text-[#111715]"
                    }`}
                  >
                    {certificate.certificateNumber}
                  </span>
                </div>

                {/* Recipient Hero */}
                <div className="border-b border-[#E6ECE9] px-6 py-6 sm:px-8 sm:py-7">
                  <p className="text-xs font-medium text-[#046A49]">
                    {certificate.programType} &middot; {certificate.companyName}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.55rem,2.8vw,2.15rem)] font-medium leading-[1.14] tracking-[-0.026em] text-[#111715]">
                    {certificate.recipientName}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[#4A5852]">{certificate.role}</p>

                  {certificate.isSample && (
                    <p className="mt-4 rounded-xl bg-[#EDF2EF] px-4 py-3 text-xs leading-relaxed text-[#283530]">
                      Reference test record (<span className="font-semibold">SOT-DEMO-2026-01</span>) for verifying lookup behavior. Official credentials added in the CMS Console show verified live status.
                    </p>
                  )}
                </div>

                {/* Clean Editorial Specification Grid (100% Geist / Inter matching SpaceOn brand) */}
                <dl className="grid grid-cols-1 sm:grid-cols-2">
                  <div className="border-b border-[#E6ECE9] px-6 py-4.5 sm:border-r sm:px-8">
                    <dt className="text-xs font-medium text-[#4A5852]">Program Type</dt>
                    <dd className="mt-1 font-display text-base font-medium text-[#111715]">
                      {certificate.programType}
                    </dd>
                  </div>

                  <div className="border-b border-[#E6ECE9] px-6 py-4.5 sm:px-8">
                    <dt className="text-xs font-medium text-[#4A5852]">Issuing Organization</dt>
                    <dd className="mt-1 font-display text-base font-medium text-[#111715]">
                      {certificate.companyName}
                    </dd>
                  </div>

                  <div className="border-b border-[#E6ECE9] px-6 py-4.5 sm:border-r sm:px-8">
                    <dt className="text-xs font-medium text-[#4A5852]">Duration</dt>
                    <dd className="mt-1 font-display text-base font-medium text-[#111715]">
                      {certificate.duration}
                    </dd>
                  </div>

                  <div className="border-b border-[#E6ECE9] px-6 py-4.5 sm:px-8">
                    <dt className="text-xs font-medium text-[#4A5852]">Issue Date</dt>
                    <dd className="mt-1 font-display text-base font-medium tabular-nums text-[#111715]">
                      {formatCredentialDate(certificate.issueDate)}
                    </dd>
                  </div>

                  {(certificate.startDate || certificate.endDate || certificate.department) && (
                    <>
                      <div className="border-b border-[#E6ECE9] px-6 py-4.5 sm:border-r sm:px-8">
                        <dt className="text-xs font-medium text-[#4A5852]">Engagement Period</dt>
                        <dd className="mt-1 font-display text-base font-medium tabular-nums text-[#111715]">
                          {certificate.startDate
                            ? formatCredentialDate(certificate.startDate)
                            : "N/A"}{" "}
                          &ndash;{" "}
                          {certificate.endDate
                            ? formatCredentialDate(certificate.endDate)
                            : "Present"}
                        </dd>
                      </div>

                      <div className="border-b border-[#E6ECE9] px-6 py-4.5 sm:px-8">
                        <dt className="text-xs font-medium text-[#4A5852]">
                          Division / Department
                        </dt>
                        <dd className="mt-1 font-display text-base font-medium text-[#111715]">
                          {certificate.department || "Software & AI Engineering"}
                        </dd>
                      </div>
                    </>
                  )}

                  {certificate.mentorName && (
                    <div className="px-6 py-4.5 sm:col-span-2 sm:px-8">
                      <dt className="text-xs font-medium text-[#4A5852]">
                        Authorized Signatory / Lead Mentor
                      </dt>
                      <dd className="mt-1 font-display text-base font-medium text-[#111715]">
                        {certificate.mentorName}
                      </dd>
                    </div>
                  )}
                </dl>

                {certificate.remarks && (
                  <div className="border-t border-[#E6ECE9] bg-[#F4F6F5]/60 px-6 py-4 sm:px-8">
                    <p className="text-xs font-medium text-[#046A49]">Program Summary</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#35423D]">
                      {certificate.remarks}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E6ECE9] px-6 py-4 sm:px-8 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D3DDD8] bg-[#F4F6F5] px-4 py-2 text-xs font-medium text-[#111715] transition-colors hover:border-[#046A49] hover:text-[#046A49]"
                >
                  <Printer className="h-4 w-4 text-[#111715]" aria-hidden="true" />
                  <span className="text-[#111715]">Print Verification Record</span>
                </button>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center text-xs font-medium text-[#046A49] underline decoration-[#D3DDD8] underline-offset-4 transition-colors hover:decoration-[#046A49]"
                >
                  Registrar inquiry? Contact SpaceOn
                </Link>
              </div>
            </div>

            {/* Right Rail: Void Obsidian Proof & QR Panel (Equal height bottom alignment) */}
            <aside className="flex flex-col justify-between rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6 text-[#F4F6F5] sm:p-7 lg:col-span-4">
              <div>
                <p className="text-xs font-medium text-[#10E8A3]">Verification QR</p>
                <h3 className="mt-1.5 font-display text-lg font-medium tracking-[-0.02em] text-[#F4F6F5]">
                  Scan or Share Credential
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9BA8A2]">
                  Scan this QR code or share the verification link to confirm record{" "}
                  <span className="font-medium text-[#F4F6F5]">
                    {certificate.certificateNumber}
                  </span>{" "}
                  directly.
                </p>

                <div className="mt-6">
                  <CertificateQrCode
                    certificateNumber={certificate.certificateNumber}
                    size={168}
                    darkSurface={true}
                    showActions={true}
                  />
                </div>
              </div>

              <dl className="mt-6 space-y-2.5 border-t border-[#1F2E27] pt-5 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#9BA8A2]">Status</dt>
                  <dd
                    className={`font-medium ${
                      isRevoked ? "text-red-300" : "text-[#10E8A3]"
                    }`}
                  >
                    {isRevoked
                      ? "Revoked"
                      : certificate.isSample
                        ? "Sample Demo Record"
                        : "Active Record"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#9BA8A2]">Issued</dt>
                  <dd className="tabular-nums text-[#F4F6F5]">
                    {formatCredentialDate(certificate.issueDate)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#9BA8A2]">Issuer</dt>
                  <dd className="text-[#C5D0CB]">{certificate.companyName}</dd>
                </div>
              </dl>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
