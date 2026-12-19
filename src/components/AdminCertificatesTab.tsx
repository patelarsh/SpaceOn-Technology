"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Plus,
  QrCode,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import type { CertificateRecord } from "@/lib/types";
import {
  CertificateQrCode,
  buildPublicVerifyUrl,
  buildVerifyPath,
} from "@/components/CertificateQrCode";

interface AdminCertificatesTabProps {
  certificates: CertificateRecord[];
  onCertificatesChange: (next: CertificateRecord[]) => void;
  onNotify: (state: "saved" | "error", message: string) => void;
}

function generateNextCertificateNumber(existing: CertificateRecord[]): string {
  const year = new Date().getFullYear();
  const realCount = existing.filter((c) => !c.isSample).length + 1;
  let seq = realCount;
  let candidate = `SOT-INT-${year}-${String(seq).padStart(3, "0")}`;
  const taken = new Set(existing.map((c) => c.certificateNumber.toUpperCase()));
  while (taken.has(candidate)) {
    seq += 1;
    candidate = `SOT-INT-${year}-${String(seq).padStart(3, "0")}`;
  }
  return candidate;
}

export function AdminCertificatesTab({
  certificates,
  onCertificatesChange,
  onNotify,
}: AdminCertificatesTabProps) {
  const [certNumber, setCertNumber] = useState(() =>
    generateNextCertificateNumber(certificates)
  );
  const [programType, setProgramType] = useState("Internship");
  const [recipientName, setRecipientName] = useState("");
  const [role, setRole] = useState("");
  const [duration, setDuration] = useState("");
  const [companyName, setCompanyName] = useState("SpaceOn Technology");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [issueDate, setIssueDate] = useState(new Date().toISOString().slice(0, 10));
  const [department, setDepartment] = useState("Software & AI Engineering");
  const [mentorName, setMentorName] = useState("SpaceOn Engineering Lead");
  const [remarks, setRemarks] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedQrId, setExpandedQrId] = useState<string | null>(
    certificates[0]?.id ?? null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return certificates;
    return certificates.filter(
      (c) =>
        c.certificateNumber.toLowerCase().includes(q) ||
        c.recipientName.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.programType.toLowerCase().includes(q)
    );
  }, [certificates, searchQuery]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !certNumber.trim() ||
      !recipientName.trim() ||
      !role.trim() ||
      !duration.trim()
    ) {
      onNotify(
        "error",
        "Certificate number, recipient name, role, and duration are required."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          certificateNumber: certNumber.trim().toUpperCase(),
          programType: programType.trim() || "Internship",
          recipientName: recipientName.trim(),
          role: role.trim(),
          duration: duration.trim(),
          companyName: companyName.trim() || "SpaceOn Technology",
          startDate: startDate.trim(),
          endDate: endDate.trim(),
          issueDate: issueDate.trim(),
          department: department.trim(),
          mentorName: mentorName.trim(),
          remarks: remarks.trim(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        certificate?: CertificateRecord;
        error?: string;
      };

      if (!res.ok || !data.certificate) {
        onNotify("error", data.error || "Could not issue certificate.");
        return;
      }

      const nextList = [data.certificate, ...certificates];
      onCertificatesChange(nextList);
      setExpandedQrId(data.certificate.id);
      setCertNumber(generateNextCertificateNumber(nextList));
      setRecipientName("");
      setRole("");
      setDuration("");
      setStartDate("");
      setEndDate("");
      setRemarks("");
      onNotify(
        "saved",
        `Certificate ${data.certificate.certificateNumber} issued with live QR verification link.`
      );
    } catch {
      onNotify("error", "Network error while creating certificate.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (cert: CertificateRecord) => {
    const nextStatus = cert.status === "active" ? "revoked" : "active";
    try {
      const res = await fetch("/api/admin/certificates", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: cert.id, status: nextStatus }),
      });
      const data = (await res.json()) as {
        certificate?: CertificateRecord;
        error?: string;
      };
      if (!res.ok || !data.certificate) {
        onNotify("error", data.error || "Failed to update certificate status.");
        return;
      }
      onCertificatesChange(
        certificates.map((c) => (c.id === cert.id ? data.certificate! : c))
      );
      onNotify(
        "saved",
        `Certificate ${cert.certificateNumber} marked ${nextStatus}.`
      );
    } catch {
      onNotify("error", "Network error updating certificate status.");
    }
  };

  const handleDelete = async (cert: CertificateRecord) => {
    try {
      const res = await fetch(
        `/api/admin/certificates?id=${encodeURIComponent(cert.id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) {
        onNotify("error", "Could not remove certificate record.");
        return;
      }
      onCertificatesChange(certificates.filter((c) => c.id !== cert.id));
      if (expandedQrId === cert.id) setExpandedQrId(null);
      onNotify("saved", `Certificate ${cert.certificateNumber} removed.`);
    } catch {
      onNotify("error", "Network error removing certificate.");
    }
  };

  const handleQuickCopyLink = async (cert: CertificateRecord) => {
    const url = buildPublicVerifyUrl(cert.certificateNumber);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(cert.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === cert.id ? null : prev));
      }, 2200);
    } catch {
      onNotify("error", "Clipboard access unavailable in this browser context.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1F2E27] pb-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#F4F6F5]">
            Certificate Registry &amp; QR Generator
          </h1>
          <p className="mt-1 text-sm text-[#9BA8A2]">
            Issue verified internship and program credentials with scannable QR codes and direct{" "}
            <code className="text-[#10E8A3]">/verify-certificate</code> links.
          </p>
        </div>
        <Link
          href="/verify-certificate"
          target="_blank"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1F2E27] bg-[#0B1410] px-4 py-2 text-xs font-medium text-[#F4F6F5] transition-colors hover:border-[#10E8A3] hover:text-[#10E8A3]"
        >
          <span>Open Verification Page</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Add Certificate Form */}
      <form
        onSubmit={handleCreate}
        className="space-y-5 rounded-xl border border-[#1F2E27] bg-[#0B1410] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-base font-semibold text-[#F4F6F5]">
            <Award className="h-4 w-4 text-[#10E8A3]" aria-hidden="true" />
            <span>Issue New Certificate</span>
          </h2>
          <button
            type="button"
            onClick={() => setCertNumber(generateNextCertificateNumber(certificates))}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#2B4036] bg-[#050C09] px-3 py-1.5 text-xs font-medium text-[#10E8A3] hover:border-[#10E8A3]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Auto-Generate Number</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="cert-number" className="block text-xs text-[#9BA8A2]">
              Certificate Number *
            </label>
            <input
              id="cert-number"
              required
              value={certNumber}
              onChange={(e) => setCertNumber(e.target.value.toUpperCase())}
              placeholder="e.g. SOT-INT-2026-001"
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 font-mono text-sm uppercase text-[#F4F6F5]"
            />
          </div>

          <div>
            <label htmlFor="cert-program" className="block text-xs text-[#9BA8A2]">
              Program / Type *
            </label>
            <select
              id="cert-program"
              value={programType}
              onChange={(e) => setProgramType(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
            >
              <option value="Internship">Internship</option>
              <option value="Industrial Training">Industrial Training</option>
              <option value="Apprenticeship">Apprenticeship</option>
              <option value="Project Completion">Project Completion</option>
              <option value="Workshop Certification">Workshop Certification</option>
            </select>
          </div>

          <div>
            <label htmlFor="cert-name" className="block text-xs text-[#9BA8A2]">
              Recipient Name *
            </label>
            <input
              id="cert-name"
              required
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Full name on certificate"
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
            />
          </div>

          <div>
            <label htmlFor="cert-role" className="block text-xs text-[#9BA8A2]">
              Role / Track *
            </label>
            <input
              id="cert-role"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Full-Stack Engineering Intern"
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
            />
          </div>

          <div>
            <label htmlFor="cert-duration" className="block text-xs text-[#9BA8A2]">
              Duration *
            </label>
            <input
              id="cert-duration"
              required
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g. 6 Months (Jan 2026 - Jun 2026)"
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
            />
          </div>

          <div>
            <label htmlFor="cert-company" className="block text-xs text-[#9BA8A2]">
              Company Name *
            </label>
            <input
              id="cert-company"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="SpaceOn Technology"
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
            />
          </div>

          <div>
            <label htmlFor="cert-start" className="block text-xs text-[#9BA8A2]">
              Start Date
            </label>
            <input
              id="cert-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
            />
          </div>

          <div>
            <label htmlFor="cert-end" className="block text-xs text-[#9BA8A2]">
              End Date
            </label>
            <input
              id="cert-end"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
            />
          </div>

          <div>
            <label htmlFor="cert-issue" className="block text-xs text-[#9BA8A2]">
              Issue Date
            </label>
            <input
              id="cert-issue"
              type="date"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
            />
          </div>

          <div>
            <label htmlFor="cert-dept" className="block text-xs text-[#9BA8A2]">
              Department / Division
            </label>
            <input
              id="cert-dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="e.g. AI & Software Systems"
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="cert-mentor" className="block text-xs text-[#9BA8A2]">
              Authorized Signatory / Lead Mentor
            </label>
            <input
              id="cert-mentor"
              value={mentorName}
              onChange={(e) => setMentorName(e.target.value)}
              placeholder="Signatory name and title"
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="cert-remarks" className="block text-xs text-[#9BA8A2]">
            Program Notes / Skills Verified (Optional)
          </label>
          <textarea
            id="cert-remarks"
            rows={2}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Key deliverables, modules, or verified performance remarks..."
            className="mt-1 w-full rounded-lg border border-[#1F2E27] bg-[#050C09] p-3 text-sm text-[#F4F6F5]"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] hover:bg-[#34F5B6] disabled:opacity-60"
        >
          <Plus className="h-4 w-4 text-[#050C09]" aria-hidden="true" />
          <span className="text-[#050C09]">
            {submitting ? "Issuing Certificate..." : "Add Certificate & Generate QR"}
          </span>
        </button>
      </form>

      {/* Issued Certificates Directory + QR Inspector */}
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-[#9BA8A2]">
            {filteredCertificates.length} of {certificates.length} Credential Records
          </p>
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9BA8A2]"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Filter issued certificates"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search certificate ID or name..."
              className="min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#0B1410] pr-3 pl-9 text-sm text-[#F4F6F5]"
            />
          </div>
        </div>

        {filteredCertificates.length === 0 ? (
          <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-6 text-sm text-[#9BA8A2]">
            No certificate records match your filter.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCertificates.map((cert) => {
              const isQrOpen = expandedQrId === cert.id;
              const isCopied = copiedId === cert.id;
              return (
                <article
                  key={cert.id}
                  className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-5"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="rounded bg-[#111916] px-2.5 py-0.5 font-semibold text-[#10E8A3]">
                          {cert.certificateNumber}
                        </span>
                        <span className="rounded border border-[#2B4036] px-2 py-0.5 text-[#C5D0CB]">
                          {cert.programType}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 ${
                            cert.status === "revoked"
                              ? "bg-red-950/60 text-red-300"
                              : "bg-[#046A49]/40 text-[#34F5B6]"
                          }`}
                        >
                          {cert.status.toUpperCase()}
                        </span>
                        {cert.isSample && (
                          <span className="rounded border border-[#2B4036] px-2 py-0.5 text-[#9BA8A2]">
                            SAMPLE DEMO
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-semibold text-[#F4F6F5]">
                        {cert.recipientName}
                      </h3>
                      <p className="text-sm text-[#C5D0CB]">
                        {cert.role} &middot; {cert.duration} &middot; {cert.companyName}
                      </p>
                      <p className="font-mono text-xs text-[#9BA8A2]">
                        Issued {cert.issueDate}
                        {cert.startDate || cert.endDate
                          ? ` | Period: ${cert.startDate || "N/A"} to ${cert.endDate || "Present"}`
                          : ""}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        aria-expanded={isQrOpen}
                        onClick={() => setExpandedQrId(isQrOpen ? null : cert.id)}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          isQrOpen
                            ? "border-[#10E8A3] bg-[#111916] text-[#10E8A3]"
                            : "border-[#2B4036] bg-[#050C09] text-[#F4F6F5] hover:border-[#10E8A3]"
                        }`}
                      >
                        <QrCode className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{isQrOpen ? "Hide QR & Link" : "QR & Link"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleQuickCopyLink(cert)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 py-2 text-xs font-medium text-[#C5D0CB] hover:border-[#10E8A3] hover:text-[#F4F6F5]"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#10E8A3]" aria-hidden="true" />
                            <span className="text-[#10E8A3]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Link</span>
                          </>
                        )}
                      </button>

                      <Link
                        href={buildVerifyPath(cert.certificateNumber)}
                        target="_blank"
                        aria-label={`Open verification page for ${cert.certificateNumber}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-xs text-[#C5D0CB] hover:border-[#10E8A3] hover:text-[#10E8A3]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => void handleToggleStatus(cert)}
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] px-3 text-xs text-[#F4F6F5] hover:border-[#10E8A3]"
                      >
                        {cert.status === "active" ? "Revoke" : "Restore"}
                      </button>

                      <button
                        type="button"
                        aria-label={`Delete certificate ${cert.certificateNumber}`}
                        onClick={() => void handleDelete(cert)}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] text-[#9BA8A2] hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {isQrOpen && (
                    <div className="mt-5 flex flex-col items-start gap-6 border-t border-[#1F2E27] pt-5 sm:flex-row sm:items-center">
                      <div className="w-full max-w-[240px]">
                        <CertificateQrCode
                          certificateNumber={cert.certificateNumber}
                          size={156}
                          darkSurface={true}
                          showActions={true}
                        />
                      </div>

                      <div className="flex-1 space-y-2 text-xs leading-relaxed text-[#9BA8A2]">
                        <p className="font-mono font-semibold text-[#10E8A3]">
                          QR &amp; DIRECT VERIFICATION ASSETS
                        </p>
                        <p>
                          Embed the downloaded PNG or SVG QR code on the recipient&apos;s printed or
                          PDF certificate. Scanning it opens{" "}
                          <code className="text-[#F4F6F5]">
                            {buildPublicVerifyUrl(cert.certificateNumber)}
                          </code>{" "}
                          and automatically displays verified credential details.
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
