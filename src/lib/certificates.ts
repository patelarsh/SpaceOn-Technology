import { promises as fs } from "node:fs";
import path from "node:path";
import type { CertificateRecord } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const CERTIFICATES_FILE = path.join(DATA_DIR, "certificates.json");

const INITIAL_CERTIFICATES: CertificateRecord[] = [
  {
    id: "cert-demo-01",
    certificateNumber: "SOT-DEMO-2026-01",
    programType: "Internship",
    recipientName: "Sample Credential Holder",
    role: "Full-Stack & AI Engineering Intern",
    duration: "6 Months (Jan 2026 - Jun 2026)",
    companyName: "SpaceOn Technology",
    startDate: "2026-01-05",
    endDate: "2026-06-30",
    issueDate: "2026-07-02",
    department: "Platform & Applied AI Engineering",
    mentorName: "SpaceOn Engineering Lead",
    remarks:
      "Reference test record demonstrating SpaceOn Technology certificate lookup, verification details, and QR code link validation.",
    status: "active",
    isSample: true,
    createdAt: "2026-07-02T09:00:00.000Z",
  },
];

export function normalizeCertificateNumber(raw: string): string {
  return raw.trim().toUpperCase();
}

async function ensureDataDir(): Promise<boolean> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    return true;
  } catch {
    return false;
  }
}

export async function readCertificates(): Promise<CertificateRecord[]> {
  const canWrite = await ensureDataDir();
  try {
    const raw = await fs.readFile(CERTIFICATES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CertificateRecord[]) : INITIAL_CERTIFICATES;
  } catch {
    if (canWrite) {
      try {
        await fs.writeFile(
          CERTIFICATES_FILE,
          JSON.stringify(INITIAL_CERTIFICATES, null, 2),
          "utf-8"
        );
      } catch {
        // Read-only serverless fallback; return seed in memory.
      }
    }
    return INITIAL_CERTIFICATES;
  }
}

export async function findCertificateByNumber(
  rawNumber: string
): Promise<CertificateRecord | null> {
  const needle = normalizeCertificateNumber(rawNumber);
  if (!needle) return null;
  const all = await readCertificates();
  return (
    all.find((item) => normalizeCertificateNumber(item.certificateNumber) === needle) ?? null
  );
}

export async function createCertificate(
  input: Omit<CertificateRecord, "id" | "createdAt" | "status" | "certificateNumber"> & {
    certificateNumber: string;
    status?: CertificateRecord["status"];
  }
): Promise<{ record?: CertificateRecord; error?: string }> {
  const normalizedNumber = normalizeCertificateNumber(input.certificateNumber);
  if (!normalizedNumber) {
    return { error: "Certificate number is required." };
  }

  const existing = await readCertificates();
  const duplicate = existing.some(
    (c) => normalizeCertificateNumber(c.certificateNumber) === normalizedNumber
  );
  if (duplicate) {
    return { error: `Certificate number ${normalizedNumber} already exists.` };
  }

  const record: CertificateRecord = {
    id: `cert-${Date.now()}`,
    certificateNumber: normalizedNumber,
    programType: input.programType.trim() || "Internship",
    recipientName: input.recipientName.trim(),
    role: input.role.trim(),
    duration: input.duration.trim(),
    companyName: input.companyName.trim() || "SpaceOn Technology",
    ...(input.startDate?.trim() ? { startDate: input.startDate.trim() } : {}),
    ...(input.endDate?.trim() ? { endDate: input.endDate.trim() } : {}),
    issueDate: input.issueDate.trim() || new Date().toISOString().slice(0, 10),
    ...(input.department?.trim() ? { department: input.department.trim() } : {}),
    ...(input.mentorName?.trim() ? { mentorName: input.mentorName.trim() } : {}),
    ...(input.remarks?.trim() ? { remarks: input.remarks.trim() } : {}),
    status: input.status ?? "active",
    isSample: false,
    createdAt: new Date().toISOString(),
  };

  await ensureDataDir();
  await fs.writeFile(CERTIFICATES_FILE, JSON.stringify([record, ...existing], null, 2), "utf-8");
  return { record };
}

export async function updateCertificate(
  id: string,
  updates: Partial<
    Pick<
      CertificateRecord,
      | "status"
      | "programType"
      | "recipientName"
      | "role"
      | "duration"
      | "companyName"
      | "startDate"
      | "endDate"
      | "issueDate"
      | "department"
      | "mentorName"
      | "remarks"
    >
  >
): Promise<CertificateRecord | null> {
  const existing = await readCertificates();
  let updatedRecord: CertificateRecord | null = null;

  const nextList = existing.map((item) => {
    if (item.id !== id) return item;
    updatedRecord = {
      ...item,
      ...updates,
    };
    return updatedRecord;
  });

  if (!updatedRecord) return null;
  await ensureDataDir();
  await fs.writeFile(CERTIFICATES_FILE, JSON.stringify(nextList, null, 2), "utf-8");
  return updatedRecord;
}

export async function deleteCertificate(id: string): Promise<boolean> {
  const existing = await readCertificates();
  const filtered = existing.filter((item) => item.id !== id);
  if (filtered.length === existing.length) return false;
  await ensureDataDir();
  await fs.writeFile(CERTIFICATES_FILE, JSON.stringify(filtered, null, 2), "utf-8");
  return true;
}
