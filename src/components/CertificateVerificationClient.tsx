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
import { isVerifyHost } from "@/lib/verifyHost";
import { CertificateQrCode, buildVerifyPath } from "@/components/CertificateQrCode";

const isVerifyHostname = () => isVerifyHost(window.location.hostname);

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
        {/* Lookup Bar: Spacious when idle, compact bar when credential is already open */}
        <div
          className={`rounded-2xl border border-[#D3DDD8] bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)] print:hidden ${
            certificate ? "p-4 sm:p-5" : "p-6 sm:p-8"
          }`}
        >
          {!certificate && (
            <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-[#046A49]">Official Registry Lookup</p>
                <h2 className="mt-1 font-display text-2xl font-medium tracking-[-0.02em] text-[#111715]">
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
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg border border-[#D3DDD8] bg-[#EDF2EF] px-3.5 py-2 text-xs font-semibold text-[#046A49] transition-colors hover:border-[#046A49] hover:bg-[#E2EBE6] lg:self-end"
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
                  className="min-h-[46px] w-full rounded-xl border border-[#D3DDD8] bg-[#F4F6F5] pr-11 pl-10 font-mono text-sm uppercase text-[#111715] placeholder:font-sans placeholder:normal-case placeholder:text-[#4A5852]/75 focus:border-[#046A49] focus:bg-white"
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
            className="mt-8 rounded-2xl border border-[#D3DDD8] bg-white p-10 text-center"
          >
            <p className="font-mono text-xs font-medium text-[#046A49]">
              Checking Credential Registry...
            </p>
            <p className="mt-2 text-sm text-[#4A5852]">
              Validating certificate{" "}
              <span className="font-mono font-semibold text-[#111715]">{lastQueriedCode}</span>
            </p>
          </div>
        )}

        {/* Idle / First-Run Empty State */}
        {!loading && !hasSearched && !certificate && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6">
              <p className="font-mono text-xs font-semibold tabular-nums text-[#046A49]">01</p>
              <h3 className="mt-2 font-display text-lg font-medium text-[#111715]">
                Instant ID Verification
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                Enter the unique certificate number printed on any SpaceOn Technology internship or
                training certificate.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6">
              <p className="font-mono text-xs font-semibold tabular-nums text-[#046A49]">02</p>
              <h3 className="mt-2 font-display text-lg font-medium text-[#111715]">
                Direct QR Deep Links
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                Scanning the QR code on an issued certificate opens this validation page
                pre-loaded with verified details.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D3DDD8] bg-white p-6">
              <p className="font-mono text-xs font-semibold tabular-nums text-[#046A49]">03</p>
              <h3 className="mt-2 font-display text-lg font-medium text-[#111715]">
                Confirm Role &amp; Duration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5852]">
                Academic institutions and hiring teams can confirm candidate name, track, duration,
                and active registry status.
              </p>
            </div>
          </div>
        )}

        {/* Verified Credential Dossier */}
        {!loading && certificate && (
          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Primary Credential Details Sheet */}
            <div className="overflow-hidden rounded-2xl border border-[#D3DDD8] bg-white shadow-[0_2px_6px_rgba(17,23,21,0.04)] lg:col-span-8">
              {/* Top Verification Banner */}
              <div
                className={`flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4 sm:px-8 ${
                  isRevoked
                    ? "border-red-200 bg-red-50 text-red-950"
                    : "border-[#1F2E27] bg-[#050C09] text-[#F4F6F5]"
                }`}
              >
                <div className="flex items-center gap-3">
                  {isRevoked ? (
                    <AlertTriangle className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#10E8A3]" aria-hidden="true" />
                  )}
                  <div>
                    <p
                      className={`text-xs font-semibold ${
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
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${
                    isRevoked
                      ? "border-red-300 bg-white text-red-900"
                      : "border-[#2B4036] bg-[#0B1410] text-[#F4F6F5]"
                  }`}
                >
                  {certificate.certificateNumber}
                </span>
              </div>

              {/* Recipient Hero */}
              <div className="border-b border-[#E6ECE9] px-6 py-6 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#046A49]">
                    {certificate.programType} Credential
                  </p>
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                      isRevoked
                        ? "bg-red-100 text-red-900"
                        : "bg-[#EDF2EF] text-[#046A49]"
                    }`}
                  >
                    {isRevoked
                      ? "Revoked"
                      : certificate.isSample
                        ? "Sample Demo"
                        : "Active Record"}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-[clamp(1.5rem,2.7vw,2.05rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[#111715]">
                  {certificate.recipientName}
                </h3>
                <p className="mt-1.5 text-base font-medium text-[#35423D]">{certificate.role}</p>

                {certificate.isSample && (
                  <p className="mt-3.5 rounded-lg bg-[#EDF2EF] px-3.5 py-2.5 text-xs leading-relaxed text-[#283530]">
                    Reference demonstration record (<code className="font-mono">SOT-DEMO-2026-01</code>) for testing verification lookup. Live candidate credentials added in the CMS Console show full verified status.
                  </p>
                )}
              </div>

              {/* Clean Typographic Specification Grid (No Decorative Library Icons) */}
              <dl className="grid grid-cols-1 sm:grid-cols-2">
                <div className="border-b border-[#E6ECE9] px-6 py-4 sm:border-r sm:px-8">
                  <dt className="text-xs font-medium text-[#4A5852]">Program Type</dt>
                  <dd className="mt-1 font-display text-base font-medium text-[#111715]">
                    {certificate.programType}
                  </dd>
                </div>

                <div className="border-b border-[#E6ECE9] px-6 py-4 sm:px-8">
                  <dt className="text-xs font-medium text-[#4A5852]">Issuing Organization</dt>
                  <dd className="mt-1 font-display text-base font-medium text-[#111715]">
                    {certificate.companyName}
                  </dd>
                </div>

                <div className="border-b border-[#E6ECE9] px-6 py-4 sm:border-r sm:px-8">
                  <dt className="text-xs font-medium text-[#4A5852]">Duration</dt>
                  <dd className="mt-1 font-display text-base font-medium text-[#111715]">
                    {certificate.duration}
                  </dd>
                </div>

                <div className="border-b border-[#E6ECE9] px-6 py-4 sm:px-8">
                  <dt className="text-xs font-medium text-[#4A5852]">Issue Date</dt>
                  <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-[#111715]">
                    {formatCredentialDate(certificate.issueDate)}
                  </dd>
                </div>

                {(certificate.startDate || certificate.endDate || certificate.department) && (
                  <>
                    <div className="border-b border-[#E6ECE9] px-6 py-4 sm:border-r sm:px-8">
                      <dt className="text-xs font-medium text-[#4A5852]">Engagement Period</dt>
                      <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-[#111715]">
                        {certificate.startDate ? formatCredentialDate(certificate.startDate) : "N/A"}{" "}
                        &ndash;{" "}
                        {certificate.endDate ? formatCredentialDate(certificate.endDate) : "Present"}
                      </dd>
                    </div>

                    <div className="border-b border-[#E6ECE9] px-6 py-4 sm:px-8">
                      <dt className="text-xs font-medium text-[#4A5852]">Division / Department</dt>
                      <dd className="mt-1 text-sm font-medium text-[#111715]">
                        {certificate.department || "Software & AI Engineering"}
                      </dd>
                    </div>
                  </>
                )}

                {certificate.mentorName && (
                  <div className="px-6 py-4 sm:col-span-2 sm:px-8">
                    <dt className="text-xs font-medium text-[#4A5852]">
                      Authorized Signatory / Lead Mentor
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#111715]">
                      {certificate.mentorName}
                    </dd>
                  </div>
                )}
              </dl>

              {certificate.remarks && (
                <div className="border-t border-[#E6ECE9] bg-[#EDF2EF]/60 px-6 py-5 sm:px-8">
                  <p className="text-xs font-semibold text-[#046A49]">Program Summary &amp; Notes</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#283530]">
                    {certificate.remarks}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E6ECE9] px-6 py-4 sm:px-8 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D3DDD8] bg-[#F4F6F5] px-4 py-2 text-xs font-semibold text-[#111715] transition-colors hover:border-[#046A49] hover:text-[#046A49]"
                >
                  <Printer className="h-4 w-4 text-[#111715]" aria-hidden="true" />
                  <span className="text-[#111715]">Print Verification Record</span>
                </button>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center text-xs font-semibold text-[#046A49] underline decoration-[#D3DDD8] underline-offset-4 transition-colors hover:decoration-[#046A49]"
                >
                  Registrar confirmation? Contact SpaceOn
                </Link>
              </div>
            </div>

            {/* Right Rail: Live QR Code & Registry Proof */}
            <aside className="rounded-2xl border border-[#1F2E27] bg-[#050C09] p-6 text-[#F4F6F5] lg:col-span-4 sm:p-7">
              <p className="text-xs font-medium text-[#10E8A3]">Digital Proof &amp; QR Code</p>
              <h3 className="mt-1.5 font-display text-lg font-medium text-[#F4F6F5]">
                Scan or Share Verification
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9BA8A2]">
                Scan this QR code or copy the verification URL to validate{" "}
                <span className="font-mono text-[#F4F6F5]">{certificate.certificateNumber}</span>{" "}
                at any time.
              </p>

              <div className="mt-6">
                <CertificateQrCode
                  certificateNumber={certificate.certificateNumber}
                  size={172}
                  darkSurface={true}
                  showActions={true}
                />
              </div>

              <dl className="mt-6 space-y-2.5 border-t border-[#1F2E27] pt-5 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#9BA8A2]">Credential Status</dt>
                  <dd
                    className={`font-semibold ${
                      isRevoked ? "text-red-300" : "text-[#10E8A3]"
                    }`}
                  >
                    {isRevoked
                      ? "Revoked"
                      : certificate.isSample
                        ? "Sample Demo Record"
                        : "Active & Verified"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#9BA8A2]">Issued Date</dt>
                  <dd className="font-mono tabular-nums text-[#F4F6F5]">
                    {formatCredentialDate(certificate.issueDate)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#9BA8A2]">Registry Domain</dt>
                  <dd className="font-mono text-[#C5D0CB]">spaceon.in</dd>
                </div>
              </dl>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
