# MHIS Visual CMS — Architecture (Milestone 5)

## Status
- Milestone 1 complete: old experimental CMS removed; public site preserved; build/typecheck passing.
- Milestone 2 complete: typed content model and component registry foundation.
- Milestone 3 complete: real visual editor with iframe canvas, selection/inline editing, section tree, registry-driven inspector, undo/redo and responsive preview. Edits currently live in browser memory; persistence, auth, media management and publishing follow in later milestones.
- Milestone 4 in progress: Cloudflare R2 media API, direct-upload client, and media library shell are in place; live verification still depends on deployed Worker bindings/secrets.
- Milestone 5 started: Firestore content schema/path helpers, chunking strategy, validation helpers, and unconfigured content-store scaffolding are in repo.
- Firebase project created via CLI: `mhis-visual-cms`.
- Development environment now includes server-side Firebase Admin wiring, emulator config, and Firestore adapter scaffolding.

## Constraints / Existing Infrastructure (verified in repo)
- Framework: Next.js 15 (App Router) + React 19 + TypeScript (`package.json`).
- Styling: Tailwind v4 + existing global/site CSS (`app/globals.css`).
- Firebase client/admin SDKs are installed for Milestone 5+ development.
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

### Firestore content architecture (Milestone 5)
- **Config**: `lib/cms/firestore.ts` parses Firestore env and exposes `CmsFirestoreConfig` / `CmsContentStore` abstractions.
- **Server init**: `lib/firebase/admin.ts` initializes Firebase Admin from server-only env vars; `lib/firebase/client.ts` exposes the browser-safe public Firebase config.
- **Admin auth**: Firebase email/password sign-in exchanges an ID token for an httpOnly session cookie at `/api/cms/session/`; `/admin` redirects unauthenticated users to `/admin/login/`.
- **Access control**: `CMS_ADMIN_EMAILS` is the server-side allowlist used to authorize CMS administrators (`om224367@gmail.com` currently).
- **Content API**: `/api/cms/content/` handles authenticated load/save/publish/restore operations; `/api/cms/public-content/` serves cacheable published snapshots only.
- **Page storage**: page metadata lives in one document (`sites/mhis/pages/{pageId}/core`); draft/published sections are chunked into subcollection docs (`draftChunks`, `publishedChunks`) to avoid oversized documents while keeping reads predictable.
- **Global content**: site navigation/settings live in `sites/mhis/globalContent/core`.
- **Revisions**: each revision gets a small root doc under `sites/mhis/revisions/{revisionId}` plus chunk docs for recoverable snapshots.
- **Publishing metadata**: per-page/global publish status is tracked separately to support safe publish and restore workflows.
- **Validation**: typed validators reject malformed page/global/revision payloads before any write.
- R2 (public delivery/cache): versioned published JSON snapshots remain the preferred delivery layer for Milestone 7+; public app should not query Firestore on every request.

## Next implementation steps
- Milestone 4: finish deployment wiring, verify browse/upload/delete against the real `mhis` bucket, and document the required Worker secrets/bindings.
- Milestone 5: finish the Firestore adapter/auth layer and the draft/publish workflow on top of the schema already introduced here.

## Development setup
1. Populate `.env.local` with the server-only Firebase service account values and the public `NEXT_PUBLIC_FIREBASE_*` values once Firebase Auth is enabled.
2. Run `npm run firebase:emulators` for local Firestore/Auth development.
3. Use `firebase use mhis-visual-cms` (or the default project in `.firebaserc`) before running deploy commands.
4. Keep the service account private key server-only; never copy it into any `NEXT_PUBLIC_*` env variable or client bundle.
