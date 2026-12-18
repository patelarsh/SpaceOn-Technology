"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Paperclip, X } from "lucide-react";
import type { JobOpening } from "@/lib/types";
import { RevealBlock } from "./MotionPrimitives";

interface CareersClientProps {
  jobs: JobOpening[];
}

export function CareersClient({ jobs }: CareersClientProps) {
  const openJobs = jobs.filter((j) => j.isOpen);
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveJob(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openModal = (job: JobOpening) => {
    setActiveJob(job);
    setStatus("idle");
    setFeedback("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;
    if (fullName.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback("Please enter your full name and a valid email address.");
      return;
    }
    if (description.trim().length < 15) {
      setStatus("error");
      setFeedback("Please include a short note about your relevant engineering experience.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const formData = new FormData();
      formData.append("type", "career");
      formData.append("jobTitle", activeJob.title);
      formData.append("fullName", fullName.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("companyName", portfolioUrl.trim() || "Candidate Application");
      formData.append(
        "description",
        `${description.trim()}${portfolioUrl ? `\n\nPortfolio / GitHub: ${portfolioUrl}` : ""}`
      );
      if (file) {
        formData.append("attachment", file);
      }

      const res = await fetch("/api/inquiries", { method: "POST", body: formData });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit application.");
        return;
      }

      setStatus("success");
      setFeedback("Application recorded. Our hiring team in Ahmedabad will follow up.");
      setFullName("");
      setEmail("");
      setPhone("");
      setPortfolioUrl("");
      setDescription("");
      setFile(null);
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your application.");
    }
  };

  if (openJobs.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-[0_1px_2px_rgba(17,23,21,0.04)]">
        <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#111715]">
          No open roles are currently published.
        </h2>
        <p className="mt-2 text-sm text-[#4A5852]">
          Send your portfolio or GitHub profile via our contact page for future openings.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-6">
        {openJobs.map((job) => (
          <RevealBlock
            key={job.id}
            className="divide-y divide-[#E6ECE9] overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)]"
          >
            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium">
                  <span className="text-[#046A49]">{job.department}</span>
                  <span aria-hidden="true" className="text-[#C5D0CB]">
                    ·
                  </span>
                  <span className="text-[#4A5852]">{job.location}</span>
                  <span aria-hidden="true" className="text-[#C5D0CB]">
                    ·
                  </span>
                  <span className="text-[#4A5852]">{job.employmentType}</span>
                </div>
                <h2 className="mt-2.5 font-display text-2xl font-medium tracking-[-0.02em] text-[#111715]">
                  {job.title}
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4A5852] sm:text-base">
                  {job.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openModal(job)}
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center rounded-lg bg-[#10E8A3] px-5 py-2.5 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6] sm:w-auto"
              >
                Apply for Role
              </button>
            </div>

            <div className="p-6 sm:px-8 sm:py-6">
              <p className="text-xs font-medium text-[#4A5852]">Core Requirements</p>
              <ul className="mt-4 divide-y divide-[#E6ECE9] text-sm text-[#111715]">
                {job.requirements.map((req, idx) => (
                  <li key={req} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <span className="mt-0.5 shrink-0 font-display text-xs font-semibold tabular-nums text-[#046A49]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>
        ))}
      </div>

      {/* Accessible Job Application Modal */}
      {activeJob && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#1F2E27] bg-[#0B1410] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#1F2E27] pb-4">
              <div>
                <p className="text-xs font-medium text-[#10E8A3]">
                  Role Application
                </p>
                <h3 id="apply-modal-title" className="mt-1 font-display text-xl font-bold text-[#F4F6F5]">
                  {activeJob.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close application dialog"
                onClick={() => setActiveJob(null)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] text-[#F4F6F5] hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="cand-name" className="block text-sm font-medium text-[#F4F6F5]">
                  Full Name *
                </label>
                <input
                  id="cand-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3.5 text-sm text-[#F4F6F5]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cand-email" className="block text-sm font-medium text-[#F4F6F5]">
                    Email *
                  </label>
                  <input
                    id="cand-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3.5 text-sm text-[#F4F6F5]"
                  />
                </div>
                <div>
                  <label htmlFor="cand-phone" className="block text-sm font-medium text-[#F4F6F5]">
                    Phone
                  </label>
                  <input
                    id="cand-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3.5 text-sm text-[#F4F6F5]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cand-url" className="block text-sm font-medium text-[#F4F6F5]">
                  GitHub, LinkedIn, or Portfolio URL
                </label>
                <input
                  id="cand-url"
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3.5 text-sm text-[#F4F6F5]"
                />
              </div>

              <div>
                <label htmlFor="cand-note" className="block text-sm font-medium text-[#F4F6F5]">
                  Relevant Experience *
                </label>
                <textarea
                  id="cand-note"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share systems you have built and why this role interests you..."
                  className="mt-1.5 w-full rounded-lg border border-[#1F2E27] bg-[#050C09] p-3 text-sm text-[#F4F6F5]"
                />
              </div>

              <div>
                <label
                  htmlFor="cand-resume"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1F2E27] bg-[#050C09] px-4 py-2 text-xs font-medium text-[#F4F6F5] hover:border-[#10E8A3]"
                >
                  <Paperclip className="h-4 w-4 text-[#10E8A3]" aria-hidden="true" />
                  <span>{file ? file.name : "Attach CV / Resume (PDF or DOCX, Max 5 MB)"}</span>
                </label>
                <input
                  id="cand-resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className="sr-only"
                />
              </div>

              {status === "error" && (
                <div role="alert" className="flex items-start gap-2.5 rounded-lg border border-red-400/50 bg-red-950/40 p-3 text-xs text-red-100">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "success" && (
                <div role="status" className="flex items-start gap-2.5 rounded-lg border border-[#10E8A3]/60 bg-[#050C09] p-3 text-xs text-[#F4F6F5]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10E8A3]" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveJob(null)}
                  className="min-h-[44px] rounded-lg border border-[#1F2E27] px-4 py-2 text-sm text-[#F4F6F5] hover:bg-white/5"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="min-h-[44px] rounded-lg bg-[#10E8A3] px-5 py-2 text-sm font-semibold text-[#050C09] hover:bg-[#34F5B6] disabled:opacity-60"
                >
                  {status === "submitting" ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
