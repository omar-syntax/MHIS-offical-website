import { getPublishedNewsStories } from "@/lib/news";
import { routeSeoMap } from "@/lib/seo/routes";

export type SearchResultKind = "page" | "news";

export type SearchResult = {
  readonly kind: SearchResultKind;
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly section: string;
  readonly keywords: readonly string[];
  readonly body: string;
  readonly date?: string;
  readonly author?: string;
};

function normalizeText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function segmentLabel(segment: string): string {
  return segment
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getSectionLabel(path: string): string {
  const first = path.split("/").filter(Boolean)[0];
  if (!first) return "Home";
  return segmentLabel(first);
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function unique(values: readonly string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

function routeKeywords(path: string, title: string, description: string, h1?: string): string[] {
  const segments = path
    .split("/")
    .filter(Boolean)
    .flatMap((segment) => [segmentLabel(segment), segment]);
  return unique([title, description, h1 ?? "", getSectionLabel(path), path, ...segments]);
}

export function getSearchDocuments(): readonly SearchResult[] {
  const pageResults: SearchResult[] = Object.entries(routeSeoMap)
    .filter(([path, seo]) => path !== "/search-results/" && seo.robots?.index !== false)
    .map(([path, seo]) => ({
      kind: "page" as const,
      title: seo.title,
      description: seo.description,
      href: path,
      section: getSectionLabel(path),
      keywords: routeKeywords(path, seo.title, seo.description, seo.srOnlyH1),
      body: `${seo.title} ${seo.description} ${seo.srOnlyH1 ?? ""}`.trim(),
    }));

  const newsResults: SearchResult[] = getPublishedNewsStories().map((story) => ({
    kind: "news" as const,
    title: story.title,
    description: story.excerpt,
    href: story.slug.endsWith("/") ? story.slug : `${story.slug}/`,
    section: story.category,
    keywords: unique([
      story.title,
      story.excerpt,
      stripHtml(story.body),
      story.category,
      story.author,
      story.date,
    ]),
    body: `${story.title} ${story.excerpt} ${stripHtml(story.body)} ${story.category} ${story.author} ${story.date}`.trim(),
    date: story.date,
    author: story.author,
  }));

  return [...pageResults, ...newsResults];
}

function scoreDocument(tokens: readonly string[], document: SearchResult): number {
  const title = normalizeText(document.title);
  const description = normalizeText(document.description);
  const body = normalizeText(document.body);
  const keywords = normalizeText(document.keywords.join(" "));
  const corpus = `${title} ${description} ${body} ${keywords}`;
  const query = tokens.join(" ");

  let score = 0;

  if (title.includes(query)) score += 120;
  if (description.includes(query)) score += 45;
  if (body.includes(query)) score += 20;
  if (keywords.includes(query)) score += 35;

  for (const token of tokens) {
    if (!token) continue;
    if (title.includes(token)) score += 32;
    if (description.includes(token)) score += 12;
    if (body.includes(token)) score += 6;
    if (keywords.includes(token)) score += 10;
    if (document.href.toLowerCase().includes(token)) score += 5;
  }

  if (tokens.every((token) => corpus.includes(token))) score += 25;
  if (tokens.length > 1 && tokens.every((token) => title.includes(token))) score += 20;

  return score;
}

function tokenize(query: string): string[] {
  return normalizeText(query).split(/\s+/).filter(Boolean);
}

export function searchSite(query: string): readonly SearchResult[] {
  const tokens = tokenize(query);
  if (!tokens.length) return [];

  return getSearchDocuments()
    .map((document) => ({ document, score: scoreDocument(tokens, document) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.document.section.localeCompare(b.document.section) || a.document.title.localeCompare(b.document.title))
    .map(({ document }) => document);
}

export function getSearchSnippet(query: string, text: string): string {
  const tokens = tokenize(query);
  if (!tokens.length) return text.length > 180 ? `${text.slice(0, 177)}...` : text;

  const source = text.trim();
  const lower = normalizeText(source);
  let index = -1;
  let length = 0;

  for (const token of tokens) {
    const position = lower.indexOf(token);
    if (position !== -1 && (index === -1 || position < index)) {
      index = position;
      length = token.length;
    }
  }

  if (index === -1) return source.length > 180 ? `${source.slice(0, 177)}...` : source;

  const start = Math.max(0, index - 70);
  const end = Math.min(source.length, index + length + 90);
  const excerpt = source.slice(start, end).trim();
  return `${start > 0 ? "..." : ""}${excerpt}${end < source.length ? "..." : ""}`;
}
