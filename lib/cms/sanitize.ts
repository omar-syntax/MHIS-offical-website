/**
 * Small, strict allowlist sanitizer for rich text produced in the visual editor.
 * Inline editing sends sanitized HTML to the document state; React renders it.
 */
const ALLOWED_TAGS = new Set(["P", "BR", "STRONG", "B", "EM", "I", "U", "UL", "OL", "LI", "A", "SPAN"]);
const ALLOWED_ATTRS: Record<string, Set<string>> = {
  A: new Set(["href", "target", "rel"]),
};

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("#") || trimmed.startsWith("/")) return !trimmed.startsWith("//");
  return /^(https?:\/\/|mailto:|tel:)/i.test(trimmed);
}

export function sanitizeRichText(html: string): string {
  if (typeof DOMParser === "undefined") {
    return escapeHtml(html);
  }

  const doc = new DOMParser().parseFromString(html, "text/html");

  const walk = (node: Node): void => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.TEXT_NODE) continue;
      if (child.nodeType !== Node.ELEMENT_NODE) {
        child.remove();
        continue;
      }

      const element = child as Element;
      if (!ALLOWED_TAGS.has(element.tagName)) {
        // Sanitize descendants, then keep the text content of unknown elements.
        walk(element);
        element.replaceWith(...Array.from(element.childNodes));
        continue;
      }

      for (const attribute of Array.from(element.attributes)) {
        const allowed = ALLOWED_ATTRS[element.tagName];
        if (!allowed || !allowed.has(attribute.name.toLowerCase())) {
          element.removeAttribute(attribute.name);
          continue;
        }
        if (attribute.name.toLowerCase() === "href" && !isSafeHref(attribute.value)) {
          element.removeAttribute("href");
        }
        if (element.tagName === "A" && element.getAttribute("target") === "_blank") {
          element.setAttribute("rel", "noopener noreferrer");
        }
      }

      walk(element);
    }
  };

  walk(doc.body);
  return doc.body.innerHTML;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function normalizeInlineValue(value: string, kind: "text" | "textMultiline" | "richText"): string {
  if (kind === "richText") return sanitizeRichText(value);
  if (kind === "textMultiline") {
    return value
      .replace(/\r/g, "")
      .split("\n")
      .map((line) => line.trim())
      .join("\n")
      .trim();
  }
  return value.replace(/\r/g, "").replace(/\n+/g, " ").trim();
}
