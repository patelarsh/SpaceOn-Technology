"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Award,
  Briefcase,
  CheckCircle2,
  FileText,
  FolderKanban,
  Inbox,
  Layers,
  LogOut,
  Menu,
  MessageSquareQuote,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Settings,
  Trash2,
  X,
} from "lucide-react";
import type {
  ArticleItem,
  CertificateRecord,
  CMSDatabase,
  InquiryRecord,
  JobOpening,
  ProjectItem,
  TestimonialItem,
} from "@/lib/types";
import { AdminCertificatesTab } from "@/components/AdminCertificatesTab";

type TabId =
  | "inquiries"
  | "certificates"
  | "services"
  | "projects"
  | "articles"
  | "testimonials"
  | "jobs"
  | "settings";

interface NavItem {
  id: TabId;
  label: string;
  group: "Operations" | "Content";
  icon: React.ComponentType<{ className?: string }>;
}

const ADMIN_NAV: NavItem[] = [
  { id: "inquiries", label: "Inquiries", group: "Operations", icon: Inbox },
  { id: "certificates", label: "Certificates", group: "Operations", icon: Award },
  { id: "jobs", label: "Careers", group: "Operations", icon: Briefcase },
  { id: "services", label: "Services", group: "Content", icon: Layers },
  { id: "projects", label: "Case Studies", group: "Content", icon: FolderKanban },
  { id: "articles", label: "Insights", group: "Content", icon: FileText },
  { id: "testimonials", label: "Testimonials", group: "Content", icon: MessageSquareQuote },
  { id: "settings", label: "Site & SEO", group: "Content", icon: Settings },
];

export function AdminDashboardClient({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<TabId>("inquiries");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [cms, setCms] = useState<CMSDatabase | null>(null);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [saveMessage, setSaveMessage] = useState("");

  // New item forms
  const [newProjectTitle, setNewProjectTitle] = useState("");
  const [newProjectCategory, setNewProjectCategory] = useState("AI & Custom Software");
  const [newProjectSummary, setNewProjectSummary] = useState("");

  const [newArticleTitle, setNewArticleTitle] = useState("");
  const [newArticleCategory, setNewArticleCategory] =
    useState<ArticleItem["category"]>("Artificial Intelligence");
  const [newArticleExcerpt, setNewArticleExcerpt] = useState("");

  const [newTestimonialQuote, setNewTestimonialQuote] = useState("");
  const [newTestimonialAuthor, setNewTestimonialAuthor] = useState("");
  const [newTestimonialRole, setNewTestimonialRole] = useState("");
  const [newTestimonialCompany, setNewTestimonialCompany] = useState("");

  const [newJobTitle, setNewJobTitle] = useState("");
  const [newJobDept, setNewJobDept] = useState("Engineering");
  const [newJobLocation, setNewJobLocation] = useState("Ahmedabad, India");
  const [newJobSummary, setNewJobSummary] = useState("");

  const fetchWorkspaceData = useCallback(async () => {
    const [cmsRes, inqRes, certRes] = await Promise.all([
      fetch("/api/cms", { cache: "no-store" }),
      fetch("/api/admin/inquiries", { cache: "no-store" }),
      fetch("/api/admin/certificates", { cache: "no-store" }),
    ]);
    if (!cmsRes.ok || !inqRes.ok || !certRes.ok) {
      if (inqRes.status === 401 || certRes.status === 401) {
        return { unauthorized: true as const };
      }
      throw new Error("Failed to load workspace data.");
    }
    const cmsJson = (await cmsRes.json()) as CMSDatabase;
    const inqJson = (await inqRes.json()) as { inquiries: InquiryRecord[] };
    const certJson = (await certRes.json()) as { certificates: CertificateRecord[] };
    return { unauthorized: false as const, cmsJson, inqJson, certJson };
  }, []);

  const loadAll = useCallback(async () => {
    setLoadingData(true);
    setLoadError("");
    try {
      const result = await fetchWorkspaceData();
      if (result.unauthorized) {
        setAuthenticated(false);
        return;
      }
      setCms(result.cmsJson);
      setInquiries(result.inqJson.inquiries);
      setCertificates(result.certJson.certificates);
    } catch {
      setLoadError("Could not load CMS or inquiry records. Retry below.");
    } finally {
      setLoadingData(false);
    }
  }, [fetchWorkspaceData]);

  useEffect(() => {
    if (!authenticated) return;
    let active = true;
    fetchWorkspaceData()
      .then((result) => {
        if (!active) return;
        if (result.unauthorized) {
          setAuthenticated(false);
          return;
        }
        setCms(result.cmsJson);
        setInquiries(result.inqJson.inquiries);
        setCertificates(result.certJson.certificates);
        setLoadError("");
      })
      .catch(() => {
        if (active) setLoadError("Could not load CMS or inquiry records. Retry below.");
      })
      .finally(() => {
        if (active) setLoadingData(false);
      });
    return () => {
      active = false;
    };
  }, [authenticated, fetchWorkspaceData]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileNavOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed.");
        return;
      }
      setAuthenticated(true);
      setPasscode("");
    } catch {
      setAuthError("Network error during login.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setCms(null);
    setInquiries([]);
    setCertificates([]);
  };

  const persistCMS = async (updated: CMSDatabase, successMsg = "Changes saved to ./data/cms.json") => {
    setSaveState("saving");
    setSaveMessage("");
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (!res.ok) {
        setSaveState("error");
        setSaveMessage("Failed to save CMS update.");
        return;
      }
      setCms(updated);
      setSaveState("saved");
      setSaveMessage(successMsg);
    } catch {
      setSaveState("error");
      setSaveMessage("Network error while saving CMS.");
    }
  };

  const handleStatusChange = async (id: string, status: InquiryRecord["status"]) => {
    const res = await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    const res = await fetch(`/api/admin/inquiries?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  if (!authenticated) {
    return (
      <section className="mx-auto flex min-h-[75dvh] max-w-md flex-col justify-center px-4 py-32">
        <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-6 sm:p-8">
          <p className="text-xs font-medium text-[#10E8A3]">
            SpaceOn CMS Console
          </p>
          <h1 className="mt-2 font-display text-2xl font-medium text-[#F4F6F5]">
            Administrator Sign In
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#9BA8A2]">
            Enter the admin passcode configured in <code className="text-[#F4F6F5]">ADMIN_PASSCODE</code>{" "}
            (default local key: <code className="text-[#10E8A3]">spaceon-admin-2026</code>).
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-passcode" className="block text-sm font-medium text-[#F4F6F5]">
                Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter admin passcode"
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3.5 text-sm text-[#F4F6F5]"
              />
            </div>

            {authError && (
              <div role="alert" className="flex items-center gap-2 rounded-lg border border-red-400/50 bg-red-950/40 p-3 text-xs text-red-100">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="min-h-[44px] w-full rounded-lg bg-[#10E8A3] px-4 py-2.5 text-sm font-semibold text-[#050C09] hover:bg-[#34F5B6] disabled:opacity-60"
            >
              {authLoading ? "Verifying..." : "Open CMS Console"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  const renderSidebarLinks = (isMobile = false) => (
    <div className="space-y-6">
      {(["Operations", "Content"] as const).map((group) => (
        <div key={group}>
          {(!sidebarCollapsed || isMobile) && (
            <p className="mb-2 px-3 text-xs font-medium text-[#9BA8A2]">
              {group}
            </p>
          )}
          <div className="space-y-1">
            {ADMIN_NAV.filter((n) => n.group === group).map((item) => {
              const Icon = item.icon;
              const isCurrent = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isCurrent ? "page" : undefined}
                  aria-label={item.label}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (isMobile) setMobileNavOpen(false);
                  }}
                  className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isCurrent
                      ? "border border-[#10E8A3] bg-[#111916] text-[#F4F6F5]"
                      : "border border-transparent text-[#9BA8A2] hover:bg-white/5 hover:text-[#F4F6F5]"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${isCurrent ? "text-[#10E8A3]" : ""}`} />
                  {(!sidebarCollapsed || isMobile) && <span>{item.label}</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="min-h-[85dvh] bg-[#050C09] pt-[74px]">
      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        {/* Desktop Collapsible Sidebar */}
        <aside
          aria-label="CMS sections"
          className={`hidden lg:flex shrink-0 flex-col justify-between border-r border-[#1F2E27] bg-[#0B1410] p-4 transition-all ${
            sidebarCollapsed ? "w-[78px]" : "w-64"
          }`}
        >
          <div>
            <div className="mb-6 flex items-center justify-between">
              {!sidebarCollapsed && (
                <span className="text-xs font-medium text-[#10E8A3]">
                  CMS Console
                </span>
              )}
              <button
                type="button"
                aria-expanded={!sidebarCollapsed}
                aria-label={sidebarCollapsed ? "Expand CMS sidebar" : "Collapse CMS sidebar"}
                onClick={() => setSidebarCollapsed((c) => !c)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] text-[#9BA8A2] hover:text-[#F4F6F5]"
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {renderSidebarLinks(false)}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            aria-label="Sign out of CMS"
            className="mt-8 flex min-h-[44px] w-full items-center gap-3 rounded-lg border border-[#1F2E27] px-3 py-2 text-sm text-[#9BA8A2] hover:border-[#10E8A3] hover:text-[#F4F6F5]"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 p-4 sm:p-8">
          {/* Mobile Bar */}
          <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#1F2E27] pb-4 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-expanded={mobileNavOpen}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1F2E27] bg-[#0B1410] px-3.5 text-sm font-medium text-[#F4F6F5]"
            >
              <Menu className="h-4 w-4 text-[#10E8A3]" aria-hidden="true" />
              <span>CMS Sections</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1F2E27] px-3.5 text-xs text-[#9BA8A2]"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Mobile Drawer */}
          {mobileNavOpen && (
            <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex bg-black/75 lg:hidden">
              <div className="w-72 bg-[#0B1410] p-5 border-r border-[#1F2E27] overflow-y-auto">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-[#10E8A3]">CMS Console</span>
                  <button
                    type="button"
                    aria-label="Close CMS navigation"
                    onClick={() => setMobileNavOpen(false)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] text-[#F4F6F5]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {renderSidebarLinks(true)}
              </div>
            </div>
          )}

          {saveMessage && (
            <div
              role={saveState === "error" ? "alert" : "status"}
              className={`mb-6 flex items-center gap-2.5 rounded-lg border p-3.5 text-sm ${
                saveState === "error"
                  ? "border-red-400/50 bg-red-950/40 text-red-100"
                  : "border-[#10E8A3]/50 bg-[#0B1410] text-[#F4F6F5]"
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10E8A3]" aria-hidden="true" />
              <span>{saveMessage}</span>
            </div>
          )}

          {loadingData && (
            <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-8 text-sm text-[#9BA8A2]">
              Loading live CMS collections and inquiry queue...
            </div>
          )}

          {loadError && (
            <div role="alert" className="rounded-xl border border-red-400/50 bg-red-950/30 p-6 text-sm text-red-100">
              <p>{loadError}</p>
              <button
                type="button"
                onClick={loadAll}
                className="mt-3 min-h-[44px] rounded-lg bg-[#10E8A3] px-4 py-2 text-xs font-medium font-semibold text-[#050C09] hover:bg-[#34F5B6]"
              >
                Retry Loading
              </button>
            </div>
          )}

          {!loadingData && !loadError && cms && (
            <>
              {/* TAB 1: INQUIRIES */}
              {activeTab === "inquiries" && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1F2E27] pb-4">
                    <div>
                      <h1 className="font-display text-2xl font-bold text-[#F4F6F5]">
                        Incoming Inquiries &amp; Applications
                      </h1>
                      <p className="mt-1 text-sm text-[#9BA8A2]">
                        Review project briefs and career applications saved in{" "}
                        <code className="text-[#F4F6F5]">./data/inquiries.json</code>.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#10E8A3]">
                      {inquiries.length} Total Records
                    </span>
                  </div>

                  {inquiries.length === 0 ? (
                    <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-8">
                      <h2 className="font-display text-lg font-semibold text-[#F4F6F5]">
                        No inquiries submitted yet.
                      </h2>
                      <p className="mt-2 text-sm text-[#9BA8A2]">
                        New submissions from the Contact form or Careers application modal appear
                        here immediately.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {inquiries.map((inq) => (
                        <article
                          key={inq.id}
                          className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-5"
                        >
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                                <span className="rounded bg-[#111916] px-2 py-0.5 text-[#10E8A3]">
                                  {inq.type.toUpperCase()}
                                </span>
                                <span className="text-[#9BA8A2]">
                                  {new Date(inq.createdAt).toLocaleString()}
                                </span>
                              </div>
                              <h2 className="mt-2 font-display text-lg font-bold text-[#F4F6F5]">
                                {inq.fullName} ({inq.companyName})
                              </h2>
                              <p className="text-xs text-[#9BA8A2]">
                                {inq.email} · {inq.phone}
                                {inq.jobTitle ? ` · Role: ${inq.jobTitle}` : ""}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <label htmlFor={`status-${inq.id}`} className="sr-only">
                                Update inquiry status
                              </label>
                              <select
                                id={`status-${inq.id}`}
                                value={inq.status}
                                onChange={(e) =>
                                  handleStatusChange(
                                    inq.id,
                                    e.target.value as InquiryRecord["status"]
                                  )
                                }
                                className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-xs text-[#F4F6F5]"
                              >
                                <option value="new">New</option>
                                <option value="reviewing">Reviewing</option>
                                <option value="scheduled">Scheduled</option>
                                <option value="archived">Archived</option>
                              </select>

                              <button
                                type="button"
                                aria-label={`Delete inquiry from ${inq.fullName}`}
                                onClick={() => handleDeleteInquiry(inq.id)}
                                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] text-[#9BA8A2] hover:border-red-400/50 hover:text-red-300"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-[#F4F6F5]">
                            {inq.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-3 border-t border-[#1F2E27] pt-3 font-mono text-xs text-[#9BA8A2]">
                            <span>Budget: {inq.budgetRange}</span>
                            <span>Timeline: {inq.timeline}</span>
                            {inq.attachmentName && (
                              <span className="text-[#10E8A3]">
                                Attachment: {inq.attachmentName}
                              </span>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB: CERTIFICATES */}
              {activeTab === "certificates" && (
                <AdminCertificatesTab
                  certificates={certificates}
                  onCertificatesChange={setCertificates}
                  onNotify={(state, message) => {
                    setSaveState(state);
                    setSaveMessage(message);
                  }}
                />
              )}

              {/* TAB 2: SERVICES */}
              {activeTab === "services" && (
                <div className="space-y-6">
                  <div className="border-b border-[#1F2E27] pb-4">
                    <h1 className="font-display text-2xl font-bold text-[#F4F6F5]">
                      Services &amp; Practice Descriptions
                    </h1>
                    <p className="mt-1 text-sm text-[#9BA8A2]">
                      Edit public service summaries directly and persist to the live site.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {cms.services.map((srv, idx) => (
                      <div
                        key={srv.id}
                        className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-5 space-y-3"
                      >
                        <p className="font-mono text-xs text-[#10E8A3]">Practice {srv.order}</p>
                        <div>
                          <label
                            htmlFor={`srv-title-${srv.id}`}
                            className="block text-xs font-medium text-[#9BA8A2]"
                          >
                            Title
                          </label>
                          <input
                            id={`srv-title-${srv.id}`}
                            value={srv.title}
                            onChange={(e) => {
                              const next = [...cms.services];
                              next[idx] = { ...srv, title: e.target.value };
                              setCms({ ...cms, services: next });
                            }}
                            className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`srv-sum-${srv.id}`}
                            className="block text-xs font-medium text-[#9BA8A2]"
                          >
                            Summary
                          </label>
                          <textarea
                            id={`srv-sum-${srv.id}`}
                            rows={2}
                            value={srv.summary}
                            onChange={(e) => {
                              const next = [...cms.services];
                              next[idx] = { ...srv, summary: e.target.value };
                              setCms({ ...cms, services: next });
                            }}
                            className="mt-1 w-full rounded-lg border border-[#1F2E27] bg-[#050C09] p-3 text-sm text-[#F4F6F5]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => persistCMS(cms, "Services updated.")}
                    className="min-h-[44px] rounded-lg bg-[#10E8A3] px-6 py-2.5 text-sm font-medium font-semibold text-[#050C09] hover:bg-[#34F5B6] hover:bg-[#4338CA]"
                  >
                    Save Services
                  </button>
                </div>
              )}

              {/* TAB 3: PROJECTS */}
              {activeTab === "projects" && (
                <div className="space-y-8">
                  <div className="border-b border-[#1F2E27] pb-4">
                    <h1 className="font-display text-2xl font-bold text-[#F4F6F5]">
                      Portfolio &amp; Case Studies
                    </h1>
                    <p className="mt-1 text-sm text-[#9BA8A2]">
                      Manage reference or verified client case studies shown on Home and /work.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-5 space-y-4">
                    <h2 className="font-display text-base font-semibold text-[#F4F6F5]">
                      Add Case Study
                    </h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        aria-label="New project title"
                        placeholder="Project title"
                        value={newProjectTitle}
                        onChange={(e) => setNewProjectTitle(e.target.value)}
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      />
                      <input
                        aria-label="New project category"
                        placeholder="Category"
                        value={newProjectCategory}
                        onChange={(e) => setNewProjectCategory(e.target.value)}
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      />
                    </div>
                    <textarea
                      aria-label="New project summary"
                      rows={2}
                      placeholder="Concise summary of problem and technical solution..."
                      value={newProjectSummary}
                      onChange={(e) => setNewProjectSummary(e.target.value)}
                      className="w-full rounded-lg border border-[#1F2E27] bg-[#050C09] p-3 text-sm text-[#F4F6F5]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newProjectTitle.trim() || !newProjectSummary.trim()) return;
                        const slug = newProjectTitle
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/(^-|-$)/g, "");
                        const nextProj: ProjectItem = {
                          id: `proj-${Date.now()}`,
                          slug,
                          title: newProjectTitle.trim(),
                          category: newProjectCategory.trim() || "Software Engineering",
                          isDemonstration: false,
                          clientLabel: "Client Delivery",
                          summary: newProjectSummary.trim(),
                          challenge: newProjectSummary.trim(),
                          technicalSolution: "Custom architecture engineered by Spaceon Technology.",
                          techStack: ["Next.js", "TypeScript", "PostgreSQL"],
                          targetOutcomes: ["[VERIFIED OUTCOME PLACEHOLDER]"],
                          mockupType: "pipeline",
                        };
                        persistCMS(
                          { ...cms, projects: [nextProj, ...cms.projects] },
                          "New case study added."
                        );
                        setNewProjectTitle("");
                        setNewProjectSummary("");
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2 text-sm font-medium font-semibold text-[#050C09] hover:bg-[#34F5B6]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Publish Case Study</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {cms.projects.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between gap-4 rounded-xl border border-[#1F2E27] bg-[#0B1410] p-4"
                      >
                        <div>
                          <p className="font-mono text-xs text-[#10E8A3]">{p.category}</p>
                          <p className="font-display text-base font-semibold text-[#F4F6F5]">
                            {p.title}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${p.title}`}
                          onClick={() =>
                            persistCMS(
                              {
                                ...cms,
                                projects: cms.projects.filter((item) => item.id !== p.id),
                              },
                              "Case study removed."
                            )
                          }
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] text-[#9BA8A2] hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: ARTICLES */}
              {activeTab === "articles" && (
                <div className="space-y-8">
                  <div className="border-b border-[#1F2E27] pb-4">
                    <h1 className="font-display text-2xl font-bold text-[#F4F6F5]">
                      Insights &amp; Editorial Articles
                    </h1>
                  </div>

                  <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-5 space-y-4">
                    <h2 className="font-display text-base font-semibold text-[#F4F6F5]">
                      Publish New Article
                    </h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        aria-label="Article title"
                        placeholder="Article headline"
                        value={newArticleTitle}
                        onChange={(e) => setNewArticleTitle(e.target.value)}
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      />
                      <select
                        aria-label="Article category"
                        value={newArticleCategory}
                        onChange={(e) =>
                          setNewArticleCategory(e.target.value as ArticleItem["category"])
                        }
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      >
                        <option value="Artificial Intelligence">Artificial Intelligence</option>
                        <option value="Software Engineering">Software Engineering</option>
                        <option value="Emerging Technologies">Emerging Technologies</option>
                        <option value="Business Automation">Business Automation</option>
                        <option value="Digital Transformation">Digital Transformation</option>
                        <option value="Product Development">Product Development</option>
                      </select>
                    </div>
                    <textarea
                      aria-label="Article excerpt"
                      rows={2}
                      placeholder="Article summary and key engineering takeaway..."
                      value={newArticleExcerpt}
                      onChange={(e) => setNewArticleExcerpt(e.target.value)}
                      className="w-full rounded-lg border border-[#1F2E27] bg-[#050C09] p-3 text-sm text-[#F4F6F5]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newArticleTitle.trim() || !newArticleExcerpt.trim()) return;
                        const slug = newArticleTitle
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/(^-|-$)/g, "");
                        const article: ArticleItem = {
                          id: `art-${Date.now()}`,
                          slug,
                          title: newArticleTitle.trim(),
                          category: newArticleCategory,
                          excerpt: newArticleExcerpt.trim(),
                          readingTime: "4 min read",
                          authorName: "Spaceon Engineering Team",
                          authorRole: "Engineering Practice",
                          publishedAt: new Date().toISOString().slice(0, 10),
                          sections: [
                            {
                              heading: "Architecture Summary",
                              paragraphs: [newArticleExcerpt.trim()],
                            },
                          ],
                        };
                        persistCMS(
                          { ...cms, articles: [article, ...cms.articles] },
                          "Article published."
                        );
                        setNewArticleTitle("");
                        setNewArticleExcerpt("");
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2 text-sm font-medium font-semibold text-[#050C09] hover:bg-[#34F5B6]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Publish Article</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {cms.articles.map((art) => (
                      <div
                        key={art.id}
                        className="flex items-center justify-between gap-4 rounded-xl border border-[#1F2E27] bg-[#0B1410] p-4"
                      >
                        <div>
                          <p className="font-mono text-xs text-[#10E8A3]">{art.category}</p>
                          <p className="font-display text-base font-semibold text-[#F4F6F5]">
                            {art.title}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Delete ${art.title}`}
                          onClick={() =>
                            persistCMS(
                              {
                                ...cms,
                                articles: cms.articles.filter((a) => a.id !== art.id),
                              },
                              "Article removed."
                            )
                          }
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] text-[#9BA8A2] hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: TESTIMONIALS */}
              {activeTab === "testimonials" && (
                <div className="space-y-8">
                  <div className="border-b border-[#1F2E27] pb-4">
                    <h1 className="font-display text-2xl font-bold text-[#F4F6F5]">
                      Verified Client Testimonials
                    </h1>
                    <p className="mt-1 text-sm text-[#9BA8A2]">
                      Hidden on the public site while empty so no fabricated testimonials are shown.
                      Add verified quotes below to display them on the Home page.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-5 space-y-4">
                    <textarea
                      aria-label="Verified client quote"
                      rows={2}
                      placeholder="Verified client quote..."
                      value={newTestimonialQuote}
                      onChange={(e) => setNewTestimonialQuote(e.target.value)}
                      className="w-full rounded-lg border border-[#1F2E27] bg-[#050C09] p-3 text-sm text-[#F4F6F5]"
                    />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <input
                        aria-label="Client name"
                        placeholder="Author name"
                        value={newTestimonialAuthor}
                        onChange={(e) => setNewTestimonialAuthor(e.target.value)}
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      />
                      <input
                        aria-label="Client role"
                        placeholder="Role / Title"
                        value={newTestimonialRole}
                        onChange={(e) => setNewTestimonialRole(e.target.value)}
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      />
                      <input
                        aria-label="Client company"
                        placeholder="Company"
                        value={newTestimonialCompany}
                        onChange={(e) => setNewTestimonialCompany(e.target.value)}
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (!newTestimonialQuote.trim() || !newTestimonialAuthor.trim()) return;
                        const entry: TestimonialItem = {
                          id: `test-${Date.now()}`,
                          quote: newTestimonialQuote.trim(),
                          authorName: newTestimonialAuthor.trim(),
                          authorRole: newTestimonialRole.trim() || "Client Stakeholder",
                          companyName: newTestimonialCompany.trim() || "Verified Client",
                          verified: true,
                        };
                        persistCMS(
                          { ...cms, testimonials: [entry, ...cms.testimonials] },
                          "Verified testimonial added."
                        );
                        setNewTestimonialQuote("");
                        setNewTestimonialAuthor("");
                        setNewTestimonialRole("");
                        setNewTestimonialCompany("");
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2 text-sm font-medium font-semibold text-[#050C09] hover:bg-[#34F5B6]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add Verified Testimonial</span>
                    </button>
                  </div>

                  {cms.testimonials.length === 0 ? (
                    <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-6 text-sm text-[#9BA8A2]">
                      No verified testimonials published yet. Public testimonial blocks remain hidden.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {cms.testimonials.map((t) => (
                        <div
                          key={t.id}
                          className="flex items-center justify-between gap-4 rounded-xl border border-[#1F2E27] bg-[#0B1410] p-4"
                        >
                          <div>
                            <p className="text-sm text-[#F4F6F5]">&ldquo;{t.quote}&rdquo;</p>
                            <p className="mt-1 text-xs text-[#9BA8A2]">
                              {t.authorName}, {t.authorRole} at {t.companyName}
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove testimonial by ${t.authorName}`}
                            onClick={() =>
                              persistCMS(
                                {
                                  ...cms,
                                  testimonials: cms.testimonials.filter((x) => x.id !== t.id),
                                },
                                "Testimonial removed."
                              )
                            }
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] text-[#9BA8A2] hover:text-red-300"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 6: CAREERS */}
              {activeTab === "jobs" && (
                <div className="space-y-8">
                  <div className="border-b border-[#1F2E27] pb-4">
                    <h1 className="font-display text-2xl font-bold text-[#F4F6F5]">
                      Careers &amp; Open Roles
                    </h1>
                  </div>

                  <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-5 space-y-4">
                    <h2 className="font-display text-base font-semibold text-[#F4F6F5]">
                      Create Job Opening
                    </h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <input
                        aria-label="Role title"
                        placeholder="Role title"
                        value={newJobTitle}
                        onChange={(e) => setNewJobTitle(e.target.value)}
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      />
                      <input
                        aria-label="Department"
                        placeholder="Department"
                        value={newJobDept}
                        onChange={(e) => setNewJobDept(e.target.value)}
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      />
                      <input
                        aria-label="Location"
                        placeholder="Location"
                        value={newJobLocation}
                        onChange={(e) => setNewJobLocation(e.target.value)}
                        className="min-h-[44px] rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      />
                    </div>
                    <textarea
                      aria-label="Role summary"
                      rows={2}
                      placeholder="Role scope and core responsibilities..."
                      value={newJobSummary}
                      onChange={(e) => setNewJobSummary(e.target.value)}
                      className="w-full rounded-lg border border-[#1F2E27] bg-[#050C09] p-3 text-sm text-[#F4F6F5]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newJobTitle.trim() || !newJobSummary.trim()) return;
                        const job: JobOpening = {
                          id: `job-${Date.now()}`,
                          title: newJobTitle.trim(),
                          department: newJobDept.trim() || "Engineering",
                          location: newJobLocation.trim() || "Ahmedabad, India",
                          employmentType: "Full-time",
                          summary: newJobSummary.trim(),
                          requirements: ["Demonstrated production engineering experience"],
                          isOpen: true,
                        };
                        persistCMS({ ...cms, jobs: [job, ...cms.jobs] }, "Role added.");
                        setNewJobTitle("");
                        setNewJobSummary("");
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-5 py-2 text-sm font-medium font-semibold text-[#050C09] hover:bg-[#34F5B6]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add Opening</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {cms.jobs.map((job) => (
                      <div
                        key={job.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#1F2E27] bg-[#0B1410] p-4"
                      >
                        <div>
                          <p className="font-mono text-xs text-[#10E8A3]">
                            {job.department} · {job.location}
                          </p>
                          <p className="font-display text-base font-semibold text-[#F4F6F5]">
                            {job.title}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              persistCMS(
                                {
                                  ...cms,
                                  jobs: cms.jobs.map((j) =>
                                    j.id === job.id ? { ...j, isOpen: !j.isOpen } : j
                                  ),
                                },
                                "Job status updated."
                              )
                            }
                            className="min-h-[44px] rounded-lg border border-[#1F2E27] px-3 text-xs text-[#F4F6F5]"
                          >
                            {job.isOpen ? "Active (Pause)" : "Paused (Activate)"}
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${job.title}`}
                            onClick={() =>
                              persistCMS(
                                { ...cms, jobs: cms.jobs.filter((j) => j.id !== job.id) },
                                "Role removed."
                              )
                            }
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1F2E27] text-[#9BA8A2] hover:text-red-300"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 7: SITE SETTINGS & SEO */}
              {activeTab === "settings" && (
                <div className="space-y-6">
                  <div className="border-b border-[#1F2E27] pb-4">
                    <h1 className="font-display text-2xl font-bold text-[#F4F6F5]">
                      Website Settings &amp; SEO Metadata
                    </h1>
                  </div>

                  <div className="rounded-xl border border-[#1F2E27] bg-[#0B1410] p-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="set-email" className="block text-xs text-[#9BA8A2]">
                          Public Contact Email
                        </label>
                        <input
                          id="set-email"
                          value={cms.settings.email}
                          onChange={(e) =>
                            setCms({
                              ...cms,
                              settings: { ...cms.settings, email: e.target.value },
                            })
                          }
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                        />
                      </div>
                      <div>
                        <label htmlFor="set-phone" className="block text-xs text-[#9BA8A2]">
                          Phone Number
                        </label>
                        <input
                          id="set-phone"
                          value={cms.settings.phone}
                          onChange={(e) =>
                            setCms({
                              ...cms,
                              settings: { ...cms.settings, phone: e.target.value },
                            })
                          }
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="set-addr" className="block text-xs text-[#9BA8A2]">
                        Ahmedabad Office Address
                      </label>
                      <input
                        id="set-addr"
                        value={cms.settings.officeAddress}
                        onChange={(e) =>
                          setCms({
                            ...cms,
                            settings: { ...cms.settings, officeAddress: e.target.value },
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-lg border border-[#1F2E27] bg-[#050C09] px-3 text-sm text-[#F4F6F5]"
                      />
                    </div>

                    <div>
                      <label htmlFor="set-seo" className="block text-xs text-[#9BA8A2]">
                        Default SEO Meta Description
                      </label>
                      <textarea
                        id="set-seo"
                        rows={2}
                        value={cms.settings.seoDefaultDescription}
                        onChange={(e) =>
                          setCms({
                            ...cms,
                            settings: {
                              ...cms.settings,
                              seoDefaultDescription: e.target.value,
                            },
                          })
                        }
                        className="mt-1 w-full rounded-lg border border-[#1F2E27] bg-[#050C09] p-3 text-sm text-[#F4F6F5]"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => persistCMS(cms, "Site settings and SEO saved.")}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10E8A3] px-6 py-2.5 text-sm font-medium font-semibold text-[#050C09] hover:bg-[#34F5B6] hover:bg-[#4338CA]"
                    >
                      <span>Save Site Settings</span>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
