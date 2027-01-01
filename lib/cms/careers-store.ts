import { randomUUID } from "crypto";
import { getServerFirebaseServices } from "@/lib/firebase/admin";
import { CMS_SITE_ID, normalizeDocumentId } from "./firestore";

export type JobStatus = "draft" | "published" | "closed";
export type ApplicationStatus = "new" | "reviewing" | "shortlisted" | "rejected" | "hired";

export type JobRecord = {
  id: string;
  title: string;
  department: string;
  employmentType: string;
  location: string;
  summary: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  applyEmail: string;
  deadline?: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string | null;
  updatedBy?: string;
};

export type JobInput = Omit<JobRecord, "id" | "createdAt" | "updatedAt" | "publishedAt"> & { id?: string };

export type CareerApplicationRecord = {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
  cvKey?: string;
  cvName?: string;
  cvUrl?: string;
  status: ApplicationStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type CareerApplicationInput = Omit<CareerApplicationRecord, "id" | "createdAt" | "updatedAt" | "status" | "notes"> & {
  id?: string;
  status?: ApplicationStatus;
  notes?: string;
};

function nowIso() {
  return new Date().toISOString();
}

function jobsPath() {
  return `sites/${CMS_SITE_ID}/jobs`;
}
function applicationsPath() {
  return `sites/${CMS_SITE_ID}/careerApplications`;
}

function cleanList(items: string[] | undefined): string[] {
  return (items ?? []).map((item) => item.trim()).filter(Boolean);
}

function normalizeJob(input: JobInput, existing?: JobRecord): JobRecord {
  const timestamp = nowIso();
  const status = input.status ?? "draft";
  return {
    id: normalizeDocumentId(input.id || existing?.id || randomUUID()) || randomUUID(),
    title: input.title.trim(),
    department: input.department.trim() || "General",
    employmentType: input.employmentType.trim() || "Full-time",
    location: input.location.trim() || "Nasr City, Cairo",
    summary: input.summary.trim(),
    description: input.description.trim(),
    requirements: cleanList(input.requirements),
    responsibilities: cleanList(input.responsibilities),
    applyEmail: input.applyEmail.trim() || "careers@mhischool.net",
    deadline: input.deadline?.trim() || undefined,
    status,
    createdAt: existing?.createdAt ?? timestamp,
    updatedAt: timestamp,
    publishedAt: status === "published" ? existing?.publishedAt ?? timestamp : status === "draft" ? null : existing?.publishedAt ?? null,
    updatedBy: input.updatedBy,
  };
}

export async function listJobRecords(): Promise<JobRecord[]> {
  const services = getServerFirebaseServices();
  if (!services) return [];
  const snap = await services.firestore.collection(jobsPath()).orderBy("updatedAt", "desc").get();
  return snap.docs.map((doc) => doc.data() as JobRecord);
}

export async function listPublishedJobRecords(): Promise<JobRecord[]> {
  return (await listJobRecords()).filter((job) => job.status === "published");
}

export async function getJobRecord(id: string): Promise<JobRecord | null> {
  const services = getServerFirebaseServices();
  if (!services) return null;
  const snap = await services.firestore.collection(jobsPath()).doc(normalizeDocumentId(id)).get();
  return snap.exists ? (snap.data() as JobRecord) : null;
}

export async function saveJobRecord(input: JobInput): Promise<JobRecord> {
  const services = getServerFirebaseServices();
  if (!services) throw new Error("Firebase is not configured.");
  const existing = input.id ? await getJobRecord(input.id) : null;
  const record = normalizeJob(input, existing ?? undefined);
  if (!record.title) throw new Error("Job title is required.");
  await services.firestore.collection(jobsPath()).doc(record.id).set(record, { merge: false });
  return record;
}

export async function deleteJobRecord(id: string): Promise<void> {
  const services = getServerFirebaseServices();
  if (!services) throw new Error("Firebase is not configured.");
  await services.firestore.collection(jobsPath()).doc(normalizeDocumentId(id)).delete();
}

export async function listApplicationRecords(): Promise<CareerApplicationRecord[]> {
  const services = getServerFirebaseServices();
  if (!services) return [];
  const snap = await services.firestore.collection(applicationsPath()).orderBy("createdAt", "desc").get();
  return snap.docs.map((doc) => doc.data() as CareerApplicationRecord);
}

export async function getApplicationRecord(id: string): Promise<CareerApplicationRecord | null> {
  const services = getServerFirebaseServices();
  if (!services) return null;
  const snap = await services.firestore.collection(applicationsPath()).doc(normalizeDocumentId(id)).get();
  return snap.exists ? (snap.data() as CareerApplicationRecord) : null;
}

export async function saveApplicationRecord(input: CareerApplicationInput): Promise<CareerApplicationRecord> {
  const services = getServerFirebaseServices();
  if (!services) throw new Error("Firebase is not configured.");
  const existing = input.id ? await getApplicationRecord(input.id) : null;
  const timestamp = nowIso();
  const record: CareerApplicationRecord = {
    id: normalizeDocumentId(input.id || existing?.id || randomUUID()) || randomUUID(),
    jobId: input.jobId,
    jobTitle: input.jobTitle.trim(),
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.trim(),
    message: input.message.trim(),
    cvKey: input.cvKey?.trim() || undefined,
    cvName: input.cvName?.trim() || undefined,
    cvUrl: input.cvUrl?.trim() || undefined,
    status: input.status ?? existing?.status ?? "new",
    notes: input.notes ?? existing?.notes ?? "",
    createdAt: existing?.createdAt ?? timestamp,
    updatedAt: timestamp,
  };
  if (!record.fullName || !record.email || !record.jobId) throw new Error("Application name, email, and job are required.");
  await services.firestore.collection(applicationsPath()).doc(record.id).set(record, { merge: false });
  return record;
}

export async function deleteApplicationRecord(id: string): Promise<void> {
  const services = getServerFirebaseServices();
  if (!services) throw new Error("Firebase is not configured.");
  await services.firestore.collection(applicationsPath()).doc(normalizeDocumentId(id)).delete();
}
