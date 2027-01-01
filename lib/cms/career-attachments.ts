import { randomUUID } from "crypto";
import { getServerFirebaseServices } from "@/lib/firebase/admin";
import { CMS_SITE_ID } from "./firestore";

export const MAX_CV_BYTES = 5 * 1024 * 1024;
const CHUNK_BYTES = 350 * 1024; // ~467 KB base64, safely below Firestore's 1 MiB document limit.

export const ALLOWED_CV_TYPES = new Map<string, string>([
  ["application/pdf", "pdf"],
  ["application/msword", "doc"],
  ["application/vnd.openxmlformats-officedocument.wordprocessingml.document", "docx"],
]);

export type CvAttachmentMeta = {
  id: string;
  name: string;
  size: number;
  contentType: string;
  chunkCount: number;
  createdAt: string;
};

export function isCvAttachmentKey(value: string): boolean {
  return /^cv_[a-f0-9-]{36}$/.test(value);
}

function safeName(name: string): string {
  return name
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120) || "cv";
}

export function cvContentType(name: string, contentType: string): string | null {
  if (ALLOWED_CV_TYPES.has(contentType)) return contentType;
  const ext = name.split(".").pop()?.toLowerCase();
  if (ext === "pdf") return "application/pdf";
  if (ext === "doc") return "application/msword";
  if (ext === "docx") return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  return null;
}

function collectionPath() {
  return `sites/${CMS_SITE_ID}/careerAttachments`;
}

export async function saveCvAttachment(file: File, name: string, contentType: string): Promise<CvAttachmentMeta> {
  const services = getServerFirebaseServices();
  if (!services) throw new Error("Attachment storage is not configured.");

  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.length === 0) throw new Error("Selected file is empty.");
  if (bytes.length > MAX_CV_BYTES) throw new Error("CV must be 5 MB or smaller.");

  const id = `cv_${randomUUID()}`;
  const meta: CvAttachmentMeta = {
    id,
    name: safeName(name),
    size: bytes.length,
    contentType,
    chunkCount: Math.ceil(bytes.length / CHUNK_BYTES),
    createdAt: new Date().toISOString(),
  };

  const docRef = services.firestore.doc(`${collectionPath()}/${id}`);
  const chunks = docRef.collection("chunks");
  for (let index = 0; index < meta.chunkCount; index += 1) {
    const slice = bytes.subarray(index * CHUNK_BYTES, (index + 1) * CHUNK_BYTES);
    await chunks.doc(String(index)).set({ index, data: slice.toString("base64") });
  }
  await docRef.set(meta);
  return meta;
}

export async function readCvAttachment(id: string): Promise<{ meta: CvAttachmentMeta; bytes: Buffer } | null> {
  const services = getServerFirebaseServices();
  if (!services) throw new Error("Attachment storage is not configured.");

  const docRef = services.firestore.doc(`${collectionPath()}/${id}`);
  const snap = await docRef.get();
  if (!snap.exists) return null;
  const meta = snap.data() as CvAttachmentMeta;
  const chunksSnap = await docRef.collection("chunks").orderBy("index", "asc").get();
  const parts = chunksSnap.docs.map((doc) => Buffer.from(String(doc.data().data ?? ""), "base64"));
  return { meta, bytes: Buffer.concat(parts) };
}

export async function deleteCvAttachment(id: string): Promise<void> {
  const services = getServerFirebaseServices();
  if (!services) return;
  const docRef = services.firestore.doc(`${collectionPath()}/${id}`);
  const chunksSnap = await docRef.collection("chunks").get();
  await Promise.all(chunksSnap.docs.map((doc) => doc.ref.delete()));
  await docRef.delete();
}
