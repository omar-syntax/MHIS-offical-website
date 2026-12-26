# MHIS Visual CMS — Architecture (Milestone 3)

## Status
- Milestone 1 complete: old experimental CMS removed; public site preserved; build/typecheck passing.
- Milestone 2 complete: typed content model and component registry foundation.
- Milestone 3 complete: real visual editor with iframe canvas, selection/inline editing, section tree, registry-driven inspector, undo/redo and responsive preview. Edits currently live in browser memory; persistence, auth, media management and publishing follow in later milestones.
- Milestone 4 in progress: Cloudflare R2 media API, direct-upload client, and media library shell are in place; live verification still depends on deployed Worker bindings/secrets.

## Constraints / Existing Infrastructure (verified in repo)
- Framework: Next.js 15 (App Router) + React 19 + TypeScript (`package.json`).
- Styling: Tailwind v4 + existing global/site CSS (`app/globals.css`).
- No Firebase/Firestore/R2 SDKs currently installed in `package.json`.
- `/admin` is a `noindex, nofollow` entry point rendering `EditorShell`.
- Media is served via `mediaUrl()` / image loader using Cloudflare CDN domain `https://cdn.rabta-eg.app` (`lib/media.ts`, `lib/image-loader.ts`, `next.config.ts`).
- Existing media keys are rooted at `/images/...` and `/videos/...`.
- SEO already exists via `lib/seo/*` and route metadata.
- Public layout is global in `app/layout.tsx` via `SiteFrame` (`components/layout/SiteFrame.tsx`), which bypasses `/admin` paths and loads editor chunks only inside the same-origin `?cmsEditor=1` preview iframe.
- No localization/i18n routing is implemented in the app router (single-language English routes/content).

## Public Website Audit (current source of truth)

### Global elements
- **Header/Navbar**: `components/layout/Navbar.tsx`
  - Logo image (`/images/mhis-logo.png`), brand name.
  - Primary nav from `lib/navigation.ts` (`siteNavigation`).
  - Header action CTAs from `lib/navigation.ts` (`headerActions`: Apply, Careers, Portal, Calendar).
  - Search form (`components/layout/SearchForm.tsx`) posting to `/search-results/`.
  - Mobile menu (`components/layout/MobileMenu.tsx`).
- **Footer**: `components/layout/Footer.tsx`
  - Utility links, contact email/phone/address, social links (Facebook/LinkedIn), portal link.
  - Accreditation/partner logos (`lib/constants/partners.ts`).
- **Shared section/navigation**: `components/layout/SecondaryNavigation.tsx`, `SectionHero.tsx`, `SubpageHero.tsx`, `PageContent.tsx`.
- **Site-wide content/constants**: `lib/constants/site.ts`, `lib/navigation.ts`, `lib/constants/partners.ts`.
- **Public search**: `lib/public-search.ts` + `components/sections/SearchResultsSection.tsx` (public-only).

### Route inventory (public)
- `/` home (composed in `app/page.tsx` from section components)
- Explore: `/explore`, `/explore/our-school`, `/explore/our-values`, `/explore/history`, `/explore/leadership`, `/explore/governance`, `/explore/safeguarding`, legacy redirects (`/explore/ics-way`)
- Join: `/join`, `/join/admissions`, `/join/admissions/tuition`, `/join/careers`
- Learn: `/learn`, `/learn/elementary`, `/learn/middle-school`, `/learn/high-school`, `/learn/high-school/university-representative`, `/learn/ib`, `/learn/scholarship`, `/learn/service-learning`, `/learn/student-support`
- Experience: `/experience`, `/experience/activities`, `/experience/host-country`, `/experience/our-campus`, `/experience/parent-community`, `/experience/trips`
- Connect: `/connect`, `/connect/alumni`, `/connect/contact`, `/connect/news-stories`, `/connect/news-stories/[slug]`, `/connect/news-stories/school-news`, legacy redirect (`/connect/news-stories/ics-news`), `/connect/social-media`
- Other: `/newfamilyexperience`, `/parentportal`, `/search-results`, `robots.ts`, `sitemap.xml`

## CMS Content Architecture

### Design principles
1. **Actual site is the visual source of truth**; CMS controls structured content and approved settings.
2. **Component registry is the single source of truth** for editable component definitions.
3. **Draft/published separation** for every page and global content document.
4. **Firestore stores structured content only** (no binaries/base64/media blobs).
5. **Cloudflare R2 + CDN** is the only media storage/delivery path; CMS stores media references (object key + metadata/alt).
6. **Public delivery must not depend on Firestore per request** (publishing will produce cacheable published artifacts; Milestone 7+).
7. **Low-cost, simple, typed**: no unnecessary services/dependencies.

### Core content model (`lib/cms/types.ts`)
- `MediaRef`: `{ key, url?, alt?, kind?, mimeType?, width?, height?, size? }` (key is canonical).
- `LinkRef`: `{ label, href, external?, variant? }`.
- `RichTextValue`: sanitized HTML string (`lib/cms/sanitize.ts` allowlist: paragraphs, line breaks, bold, italic, underline, links, lists, spans).
- `SeoFields`: title/description/OG/canonical/noIndex.
- `SectionInstance<TType, TData>`: stable `id`, `type`, `data`, optional `settings` (visibility/anchor).
- `PageDocument`: route/id, slug, title, template, SEO, ordered `sections[]`, metadata.
- `GlobalContent`: navigation/header/footer/site settings/social/contact/media defaults.
- `DraftPublishedBundle<T>`: `{ draft, published, revision, updatedAt, updatedBy }` shape for storage/publishing workflow.
- `FieldSchema` / `SectionSchema` / `RegistrySectionDefinition`: typed inspector schema and renderer binding.

### Component registry (`lib/cms/registry.ts`)
Single source of truth for 15 bound section types, each with `type`, `label`, `category`, `description`, `schema`, `defaults`, and `rendererKey`:
`heroVideo`, `introText`, `factsGrid`, `schoolExperience`, `campusSlideshow`, `activityTiles`, `testimonials`, `partnersMarquee`, `socialNews`, `newsStoriesGrid`, `imageFeatureRow`, `imageNavigationGrid`, `accordion`, `responsiveTabs`, `promotionCards`.

`components/cms-editor/CmsSectionRenderer.tsx` maps every `rendererKey` to the real React section component used by the public website. `lib/cms/page-documents.ts` seeds `/` with the exact current homepage content (9 sections) and returns `null` for unbound routes.

### Visual editor runtime (Milestone 3)
- **Isolation**: `SiteFrame` dynamically imports `EditorPreview` and `EditorCanvas` client-only when `window.parent !== window` and `?cmsEditor=1`. Public visitors never load editor chunks and public HTML has zero `data-cms-*` attributes.
- **Bridge** (`lib/cms/editor-bridge.ts`): same-origin `postMessage` protocol (`CMS_BRIDGE_CHANNEL = "mhis-cms-editor"`) carrying `cms:hello`, `cms:document`, `cms:ready`, `cms:select`, `cms:field-change`, `cms:section-action`. Typed dot-path helpers (`getByPath`, `setByPath`) operate on immutable `PageDocument` clones.
- **Markers** (`lib/cms/markers.ts`): `cmsSectionAttrs` / `cmsFieldAttrs` emit `data-cms-*` attributes only when a `CmsBinding` is passed by `CmsSectionRenderer`.
- **Canvas** (`components/cms-editor/EditorCanvas.tsx`): hover/selection outlines, contextual toolbar, Alt+click to select parent section, double-click inline editing (`contentEditable` as input surface only), sanitized updates sent to parent state, section move/duplicate/delete actions.
- **Editor shell** (`components/cms-editor/EditorShell.tsx`): owns live `PageDocument` state, per-page undo/redo (Ctrl+Z / Ctrl+Shift+Z), route switcher with honest Editable/Preview badges, responsive viewport modes, section tree with drag/drop (`components/cms-editor/SectionTree.tsx`), and registry-driven contextual inspector (`components/cms-editor/InspectorFields.tsx`) supporting text, multiline text, rich text (bold/italic/links/lists), number, boolean, select, media key/alt, link, and repeatable list items with add/remove/reorder.
- **Unbound routes**: render the real public page read-only with an explicit status notice; no fake editing is offered.

### Firestore/R2 publishing direction (for next milestones)
- Firestore (source of truth): `sites/mhis/pages/{pageId}/draft|published`, `sites/mhis/global/*`, `sites/mhis/revisions/*`, publish metadata.
- R2 (public delivery/cache): versioned published JSON snapshots (e.g. `cms/published/pages/{pageId}.json`, `cms/published/global.json`) served via CDN/cache; public app reads snapshots/static artifacts, not Firestore.
- Media: R2 objects under existing bucket/prefixes; CDN URLs via `cdn.rabta-eg.app`.

## Next implementation steps
- Milestone 4: finish deployment wiring, verify browse/upload/delete against the real `mhis` bucket, and document the required Worker secrets/bindings.
- Milestone 5+: Firestore adapters, auth, draft/autosave/publish, preview, public snapshot delivery.
