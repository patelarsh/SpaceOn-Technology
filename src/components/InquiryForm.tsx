"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Paperclip, X } from "lucide-react";

const SERVICE_OPTIONS = [
  "Artificial Intelligence & Machine Learning",
  "Custom Software Development",
  "Web Development",
  "Mobile App Development",
  "SaaS Product Development",
  "Cloud & DevOps",
  "UI/UX Design",
];

const BUDGET_OPTIONS = [
  "Under $10,000",
  "$10,000 to $25,000",
  "$25,000 to $50,000",
  "$50,000 to $100,000",
  "$100,000+",
  "To be scoped",
];

const TIMELINE_OPTIONS = [
  "Immediate (Within 2 weeks)",
  "1 to 3 months",
  "3 to 6 months",
  "6+ months / Ongoing partner",
];

interface InquiryFormProps {
  defaultService?: string;
  variant?: "dark" | "light";
}

export function InquiryForm({ defaultService, variant = "dark" }: InquiryFormProps) {
  const isLight = variant === "light";
  const surfaceClass = isLight
    ? "border-[#D3DDD8] bg-white shadow-[0_1px_2px_rgba(17,23,21,0.04)]"
    : "border-[#1F2E27] bg-[#0B1410]";
  const labelClass = isLight ? "text-[#111715]" : "text-[#F4F6F5]";
  const starClass = isLight ? "text-[#046A49]" : "text-[#10E8A3]";
  const inputClass = isLight
    ? "border-[#D3DDD8] bg-[#F4F6F5] text-[#111715] placeholder:text-[#4A5852] focus:border-[#046A49]"
    : "border-[#1F2E27] bg-[#050C09] text-[#F4F6F5] placeholder:text-[#9BA8A2] focus:border-[#10E8A3]";
  const mutedTextClass = isLight ? "text-[#4A5852]" : "text-[#9BA8A2]";
  const attachClass = isLight
    ? "border-[#D3DDD8] bg-[#F4F6F5] text-[#111715] hover:border-[#046A49]"
    : "border-[#1F2E27] bg-[#050C09] text-[#F4F6F5] hover:border-[#10E8A3]";
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(
    defaultService ? [defaultService] : []
  );
  const [budgetRange, setBudgetRange] = useState(BUDGET_OPTIONS[1]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [description, setDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0] ?? null;
    if (picked && picked.size > 5 * 1024 * 1024) {
      setStatus("error");
      setFeedback("Attachment exceeds the 5 MB limit. Please select a smaller file.");
      e.target.value = "";
      return;
    }
    setStatus("idle");
    setFeedback("");
    setFile(picked);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setStatus("error");
      setFeedback("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid business email address.");
      return;
    }
    if (description.trim().length < 15) {
      setStatus("error");
      setFeedback("Please share at least 15 characters describing your project scope.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const formData = new FormData();
      formData.append("type", "project");
      formData.append("fullName", fullName.trim());
      formData.append("email", email.trim());
      formData.append("companyName", companyName.trim());
      formData.append("phone", phone.trim());
      formData.append("budgetRange", budgetRange);
      formData.append("timeline", timeline);
      formData.append("description", description.trim());
      formData.append("website", honeypot);
      selectedServices.forEach((srv) => formData.append("requiredServices", srv));
      if (file) {
        formData.append("attachment", file);
      }

      const res = await fetch("/api/inquiries", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit your project brief. Please try again.");
        return;
      }

      setStatus("success");
      setReferenceId(data.id ?? "");
      setFeedback(
        data.message ||
          "Your project brief has been received. Our team will review and respond."
      );
      setFullName("");
      setEmail("");
      setCompanyName("");
      setPhone("");
      setSelectedServices([]);
      setDescription("");
      setFile(null);
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your brief. Please check your connection.");
    }
  };

  return (
    <form
      id="inquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl border p-6 sm:p-8 ${surfaceClass}`}
    >
      {/* Honeypot field for automated bot filtering */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="inquiry-website">Website</label>
        <input
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={`block text-sm font-medium ${labelClass}`}>
            Full Name <span className={starClass}>*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={`mt-2 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${inputClass}`}
          />
        </div>

        <div>
          <label htmlFor="email" className={`block text-sm font-medium ${labelClass}`}>
            Business Email <span className={starClass}>*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={`mt-2 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${inputClass}`}
          />
        </div>

        <div>
          <label htmlFor="companyName" className={`block text-sm font-medium ${labelClass}`}>
            Company Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Your organization"
            className={`mt-2 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${inputClass}`}
          />
        </div>

        <div>
          <label htmlFor="phone" className={`block text-sm font-medium ${labelClass}`}>
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your phone number"
            className={`mt-2 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${inputClass}`}
          />
        </div>
      </div>

      {/* Required Services */}
      <fieldset className="mt-6">
        <legend className={`text-sm font-medium ${labelClass}`}>Required Services</legend>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SERVICE_OPTIONS.map((service) => {
            const checked = selectedServices.includes(service);
            return (
              <label
                key={service}
                className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-[13px] ${
                  checked
                    ? isLight
                      ? "border-[#046A49] bg-[#E6ECE9] text-[#111715]"
                      : "border-[#10E8A3] bg-[#111916] text-[#F4F6F5]"
                    : isLight
                      ? "border-[#D3DDD8] bg-[#F4F6F5] text-[#4A5852] hover:border-[#046A49]/60 hover:text-[#111715]"
                      : "border-[#1F2E27] bg-[#050C09] text-[#9BA8A2] hover:border-[#2B4036] hover:text-[#F4F6F5]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleService(service)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-sm border ${
                    checked
                      ? isLight
                        ? "border-[#046A49] bg-[#046A49]"
                        : "border-[#10E8A3] bg-[#10E8A3]"
                      : isLight
                        ? "border-[#9BA8A2] bg-white"
                        : "border-[#2B4036]"
                  }`}
                />
                <span>{service}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="budgetRange" className={`block text-sm font-medium ${labelClass}`}>
            Estimated Budget
          </label>
          <select
            id="budgetRange"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className={`mt-2 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${inputClass}`}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="timeline" className={`block text-sm font-medium ${labelClass}`}>
            Project Timeline
          </label>
          <select
            id="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={`mt-2 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${inputClass}`}
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="description" className={`block text-sm font-medium ${labelClass}`}>
          Project Description <span className={starClass}>*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Outline your goals, users, key workflows, or integration requirements..."
          className={`mt-2 w-full rounded-lg border px-3.5 py-3 text-sm transition-colors ${inputClass}`}
        />
      </div>

      {/* Optional File Attachment */}
      <div className="mt-5">
        <label htmlFor="attachment" className={`block text-sm font-medium ${labelClass}`}>
          Optional Specification or RFP Attachment
        </label>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <label
            htmlFor="attachment"
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${attachClass}`}
          >
            <Paperclip className={`h-4 w-4 shrink-0 ${starClass}`} aria-hidden="true" />
            <span>{file ? "Replace File" : "Attach Brief (Max 5 MB)"}</span>
          </label>
          <input
            id="attachment"
            name="attachment"
            type="file"
            accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.webp"
            onChange={handleFileChange}
            className="sr-only"
          />
          {file && (
            <span
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs ${
                isLight
                  ? "border-[#D3DDD8] bg-[#F4F6F5] text-[#111715]"
                  : "border-[#1F2E27] bg-[#050C09] text-[#F4F6F5]"
              }`}
            >
              <span>{file.name}</span>
              <button
                type="button"
                aria-label="Remove attached file"
                onClick={() => setFile(null)}
                className={isLight ? "text-[#4A5852] hover:text-[#111715]" : "text-[#9BA8A2] hover:text-[#F4F6F5]"}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </span>
          )}
        </div>
      </div>

      {/* Accessible Feedback Banner (text + icon, never color alone) */}
      {status === "error" && (
        <div
          role="alert"
          className={`mt-6 flex items-start gap-3 rounded-lg border p-4 text-sm ${
            isLight
              ? "border-red-300 bg-red-50 text-red-950"
              : "border-red-400/50 bg-red-950/40 text-[#F4F6F5]"
          }`}
        >
          <AlertCircle
            className={`mt-0.5 h-4 w-4 shrink-0 ${isLight ? "text-red-700" : "text-red-300"}`}
            aria-hidden="true"
          />
          <div>
            <p className="font-medium">Submission needs attention</p>
            <p className={`mt-0.5 text-xs ${isLight ? "text-red-800" : "text-red-100"}`}>
              {feedback}
            </p>
          </div>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className={`mt-6 flex items-start gap-3 rounded-lg border p-4 text-sm ${
            isLight
              ? "border-[#046A49]/40 bg-[#E6ECE9] text-[#111715]"
              : "border-[#10E8A3]/60 bg-[#050C09] text-[#F4F6F5]"
          }`}
        >
          <CheckCircle2
            className={`mt-0.5 h-4 w-4 shrink-0 ${starClass}`}
            aria-hidden="true"
          />
          <div>
            <p className="font-medium">Project Brief Recorded</p>
            <p className={`mt-0.5 text-xs ${mutedTextClass}`}>{feedback}</p>
            {referenceId && (
              <p className={`mt-1 font-mono text-[11px] ${starClass}`}>
                Reference ID: {referenceId}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className={`text-xs ${mutedTextClass}`}>
          Reviewed directly by a SpaceOn engineering lead.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#10E8A3] bg-[#10E8A3] px-7 py-3 text-sm font-semibold text-[#050C09] transition-colors hover:bg-[#34F5B6] active:bg-[#0DD193] disabled:opacity-60"
        >
          {status === "submitting" ? "Sending Project Brief..." : "Discuss Your Project"}
        </button>
      </div>
    </form>
  );
}
