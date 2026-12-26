import type { PageDocument } from "./types";

export const CMS_BRIDGE_CHANNEL = "mhis-cms-editor";

export type EditorSelection = {
  sectionId: string;
  /** Dot path into section.data, e.g. "title" or "items.2.quote". */
  fieldPath?: string;
  /** Index of a repeated item when a list field is selected. */
  itemIndex?: number;
};

export type EditorMessage =
  | { type: "cms:hello"; path: string }
  | { type: "cms:ready"; path: string }
  | { type: "cms:select"; selection: EditorSelection | null }
  | { type: "cms:field-change"; sectionId: string; fieldPath: string; value: string; html?: boolean }
  | { type: "cms:section-action"; sectionId: string; action: "up" | "down" | "duplicate" | "delete" }
  | { type: "cms:document"; path: string; page: PageDocument | null };

type BridgeEnvelope = {
  channel: typeof CMS_BRIDGE_CHANNEL;
  message: EditorMessage;
};

function isEditorMessage(value: unknown): value is EditorMessage {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  switch (candidate.type) {
    case "cms:hello":
    case "cms:ready":
      return typeof candidate.path === "string";
    case "cms:select":
      return (
        candidate.selection === null ||
        (typeof candidate.selection === "object" &&
          candidate.selection !== null &&
          typeof (candidate.selection as Record<string, unknown>).sectionId === "string")
      );
    case "cms:field-change":
      return (
        typeof candidate.sectionId === "string" &&
        typeof candidate.fieldPath === "string" &&
        typeof candidate.value === "string"
      );
    case "cms:section-action":
      return (
        typeof candidate.sectionId === "string" &&
        ["up", "down", "duplicate", "delete"].includes(String(candidate.action))
      );
    case "cms:document":
      return typeof candidate.path === "string";
    default:
      return false;
  }
}

export function postCmsMessage(target: Window, message: EditorMessage): void {
  const envelope: BridgeEnvelope = { channel: CMS_BRIDGE_CHANNEL, message };
  target.postMessage(envelope, window.location.origin);
}

export function parseCmsMessage(event: MessageEvent): EditorMessage | null {
  if (event.origin !== window.location.origin) return null;
  const data = event.data as Partial<BridgeEnvelope> | null;
  if (!data || data.channel !== CMS_BRIDGE_CHANNEL) return null;
  if (!isEditorMessage(data.message)) return null;
  return data.message;
}

/** Dot-path helpers shared by the inspector, canvas and renderer. */
export function getByPath(source: unknown, path: string): unknown {
  if (!path) return source;
  return path.split(".").reduce<unknown>((current, segment) => {
    if (current === null || current === undefined) return undefined;
    if (Array.isArray(current)) {
      const index = Number(segment);
      return Number.isInteger(index) ? current[index] : undefined;
    }
    if (typeof current === "object") {
      return (current as Record<string, unknown>)[segment];
    }
    return undefined;
  }, source);
}

export function setByPath<T>(source: T, path: string, value: unknown): T {
  const segments = path.split(".").filter(Boolean);
  if (segments.length === 0) return source;

  const clone: unknown = structuredClone(source);
  let cursor: Record<string, unknown> | unknown[] = clone as Record<string, unknown>;

  for (let index = 0; index < segments.length - 1; index += 1) {
    const segment = segments[index];
    const nextSegment = segments[index + 1];
    const isNextArray = /^\d+$/.test(nextSegment);
    const currentValue = Array.isArray(cursor)
      ? cursor[Number(segment)]
      : (cursor as Record<string, unknown>)[segment];

    if (currentValue === null || typeof currentValue !== "object") {
      const container: unknown = isNextArray ? [] : {};
      if (Array.isArray(cursor)) cursor[Number(segment)] = container;
      else cursor[segment] = container;
      cursor = container as Record<string, unknown> | unknown[];
    } else {
      cursor = currentValue as Record<string, unknown> | unknown[];
    }
  }

  const last = segments[segments.length - 1];
  if (Array.isArray(cursor)) cursor[Number(last)] = value;
  else cursor[last] = value;

  return clone as T;
}
