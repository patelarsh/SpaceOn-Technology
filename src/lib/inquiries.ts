import { promises as fs } from "node:fs";
import path from "node:path";
import type { InquiryRecord } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

async function ensureDirs(): Promise<boolean> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    return true;
  } catch {
    return false;
  }
}

export async function readInquiries(): Promise<InquiryRecord[]> {
  const canWrite = await ensureDirs();
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as InquiryRecord[]) : [];
  } catch {
    if (canWrite) {
      try {
        await fs.writeFile(INQUIRIES_FILE, "[]", "utf-8");
      } catch {
        // Ignore read-only filesystem fallback when reading empty inquiries.
      }
    }
    return [];
  }
}

export async function appendInquiry(record: InquiryRecord): Promise<InquiryRecord> {
  const existing = await readInquiries();
  const updated = [record, ...existing];
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(updated, null, 2), "utf-8");
  return record;
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryRecord["status"]
): Promise<InquiryRecord | null> {
  const existing = await readInquiries();
  let updatedItem: InquiryRecord | null = null;
  const updated = existing.map((item) => {
    if (item.id === id) {
      updatedItem = { ...item, status };
      return updatedItem;
    }
    return item;
  });
  if (!updatedItem) return null;
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(updated, null, 2), "utf-8");
  return updatedItem;
}

export async function deleteInquiry(id: string): Promise<boolean> {
  const existing = await readInquiries();
  const filtered = existing.filter((item) => item.id !== id);
  if (filtered.length === existing.length) return false;
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(filtered, null, 2), "utf-8");
  return true;
}
