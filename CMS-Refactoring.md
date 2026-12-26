# MASTER IMPLEMENTATION PROMPT — MHIS Visual CMS
## Production-Ready Visual Content Management System

You are acting as a **Senior Full-Stack Engineer, Software Architect, UI/UX Designer, and Performance Engineer**.

Your task is to completely replace the existing experimental CMS implementation in the MHIS website project with a professional, production-ready Visual CMS.

This is not a prototype, not a UI-only dashboard, and not a mock implementation.

The final product must be a fully functional, reliable, secure, performant, maintainable content management system that allows non-technical school administrators to manage virtually every aspect of the website without needing developer assistance.

Work carefully, follow the milestones in order, and do not rush or skip implementation, testing, or verification.

---

# 1. PROJECT CONTEXT

MHIS is an existing, fully developed school website built with Next.js and React.

The public-facing website is already implemented, and its pages, components, layouts, responsive behavior, branding, and visual identity are established.

Your job is NOT to rebuild or redesign the public website.

Your job is to build a Visual CMS that integrates with the existing website and allows administrators to edit its content visually.

### Existing infrastructure

The project already uses or is designed around:

- Next.js and React.
- TypeScript.
- Firebase Authentication.
- Cloud Firestore.
- Cloudflare R2 for media storage.
- Cloudflare CDN for media delivery.
- Existing Cloudflare media domain: `cdn.rabta-eg.app`.
- Existing R2 bucket: `mhis`.
- Existing media directories include `images/` and `videos/`.

IMPORTANT:

Before implementing anything, inspect the actual repository, configuration, deployment environment, existing Firebase setup, Cloudflare configuration, and project architecture.

Do not assume that the current implementation matches this description perfectly.

Reuse existing infrastructure wherever appropriate. Do not introduce unnecessary third-party services, paid dependencies, databases, or infrastructure.

The goal is to keep operational costs as low as reasonably possible without sacrificing performance, security, or functionality.

---

# 2. CRITICAL REQUIREMENT: DELETE THE OLD CMS FIRST

This is the first implementation task.

The project currently contains an experimental CMS that was previously built using mock data.

We do not want to extend it, patch it, or reuse its architecture.

We want a completely fresh implementation.

### Required actions

1. Thoroughly inspect the existing CMS implementation.
2. Identify every file, component, route, hook, utility, mock dataset, temporary API, and CMS-specific configuration belonging to the old system.
3. Identify dependencies that were introduced exclusively for the old CMS.
4. Remove the old CMS implementation completely.
5. Remove its mock data, fake API responses, placeholder functionality, and unused CMS dependencies.
6. Remove obsolete routes and components associated with the old CMS.
7. Clean up imports and references that would otherwise break the project.
8. Verify that no obsolete CMS functionality remains.

### VERY IMPORTANT

Deleting the old CMS must NEVER damage:

- The existing public website.
- Existing website pages.
- Shared React components used by the public website.
- Existing layouts and design systems.
- Images and videos already uploaded to Cloudflare.
- Existing website functionality.
- SEO implementation.
- Existing Firebase configuration that is still required.
- Existing deployment configuration.

Do not delete shared components simply because the old CMS imports them.

Do not delete existing media.

Do not perform broad destructive cleanup without verifying ownership and dependencies.

Before making destructive changes, create a Git checkpoint or an equivalent recoverable backup.

After removal, run the build and relevant tests to verify that the public website remains intact.

**Milestone 1 is complete only when the old CMS is genuinely removed and the existing public website still builds and works correctly.**

---

# 3. PRODUCT VISION

We are building a:

**Visual, Component-Based, Front-End Content Management System.**

The experience should be inspired by professional visual website editors and page builders, particularly the ability to interact directly with the actual website.

The CMS should not feel like a traditional administrative dashboard filled with disconnected forms.

Instead, the administrator should see the actual website inside the editing interface.

### Main interface structure

The CMS should contain:

1. A central website canvas occupying approximately 75% of the available workspace.
2. A contextual editing sidebar occupying the remaining space.
3. A professional top toolbar.
4. A page navigation interface.
5. A component/section management interface.
6. A media library.
7. Publishing and version-management controls.

The layout must be responsive and optimized for desktop administration.

The central canvas must display the actual website, using the actual React components and layouts.

The CMS must not create a separate fake representation of the website.

### Editing experience

Administrators must be able to:

- Click any editable text element.
- Select the element visually.
- See its editing properties in the sidebar.
- Edit text directly inside the website preview.
- Edit the same text through the sidebar.
- Replace images.
- Select existing images from Cloudflare.
- Upload new images and videos.
- Edit links and button destinations.
- Modify component properties.
- Add new sections.
- Remove sections.
- Reorder sections using drag and drop.
- Add and remove repeated component items.
- Edit all nested content.
- Preview changes before publishing.

All changes should appear immediately in the editing preview.

The editor must visually distinguish selected elements and provide clear hover, focus, and selection states.

Avoid intrusive selection overlays that interfere with the actual website design.

---

# 4. MILESTONE 2 — CONTENT ARCHITECTURE AND COMPONENT REGISTRY

Do not start building the complete visual editor before understanding the existing website.

This milestone is extremely important.

### 4.1 Inspect the entire website

Inspect all existing public routes and identify:

- Every page.
- Every major section.
- Every reusable component.
- Every content-bearing component.
- Every repeated content structure.
- Every image and video field.
- Every button and navigation link.
- Global website elements.
- Header and footer structures.
- Multilingual content, where applicable.

Create an internal inventory of all pages and components.

### 4.2 Build a centralized component registry

Implement a reusable, typed component registry.

Each editable component must have:

- A stable component identifier.
- A component type.
- A content schema.
- Editable properties.
- Validation rules.
- A corresponding visual renderer.
- An appropriate editing interface.
- Default values where appropriate.

The registry must be the single source of truth for editable component definitions.

Avoid implementing separate, duplicated editing logic for individual pages.

### 4.3 Support all relevant component types

The system must support the existing website's actual component structures, including:

**Text components**
- Headings.
- Paragraphs.
- Rich text.
- Lists.
- Captions.
- Labels.

**Media components**
- Images.
- Videos.
- Image galleries.
- Sliders.

**Content components**
- Cards.
- Accordions.
- FAQs.
- Testimonials.
- Statistics.
- Repeated content lists.
- Call-to-action sections.

**Navigation components**
- Header.
- Navigation menus.
- Dropdown menus.
- Footer.
- Social links.

**Layout components**
- Hero sections.
- Content sections.
- Two-column layouts.
- Multi-column grids.
- Background sections.

This list is not a reason to invent unnecessary components. Support the components that actually exist in MHIS, and provide a reusable architecture for extending them.

### 4.4 Dynamic section management

Administrators must be able to:

- Add sections to a page.
- Remove sections.
- Duplicate sections.
- Reorder sections.
- Edit section-level properties.
- Change permitted background settings.
- Manage nested components.
- Add, remove, and reorder repeated items.

The system must preserve layout integrity.

Do not allow administrators to accidentally break the website's underlying structure, CSS, responsive behavior, or design system.

The CMS controls content and approved presentation properties, not arbitrary source code.

### Acceptance criteria

Every editable component must have a functioning editor.

There must be no components that appear editable but do not actually save their changes.

---

# 5. MILESTONE 3 — VISUAL EDITOR IMPLEMENTATION

Build the actual visual editing environment.

### 5.1 Website canvas

Render the actual website components inside the editor.

Implement:

- Visual element selection.
- Selection outlines.
- Hover states.
- Contextual toolbars.
- Inline editing.
- Component identification.
- Nested component selection.
- Scroll-to-selected-element behavior.

The editor must support selecting individual elements without accidentally selecting their parent containers.

Provide a clear way to select parent sections when necessary.

### 5.2 Inline text editing

Administrators should be able to click text and edit it directly.

Support:

- Plain text editing.
- Rich text editing where required.
- Headings.
- Paragraphs.
- Bold and italic formatting.
- Links.
- Lists.
- Appropriate text formatting options.

Do not use unsafe direct DOM manipulation as the primary content-management mechanism.

All edits must update the editor's underlying content state.

Preserve the existing typography and visual design by default.

### 5.3 Contextual sidebar

The sidebar must change depending on the selected element.

Examples:

**When selecting text:**
- Text content.
- Text formatting.
- Alignment.
- Supported typography options.

**When selecting an image:**
- Current image.
- Replace image.
- Open media library.
- Alt text.
- Image display settings.

**When selecting an accordion:**
- Accordion title.
- Items.
- Question and answer fields.
- Add item.
- Delete item.
- Reorder items.

**When selecting a section:**
- Section properties.
- Background.
- Supported layout settings.
- Visibility settings if supported.
- Duplicate.
- Delete.

Use appropriate editors for each component type.

Avoid one generic properties form for everything.

### 5.4 Responsive preview

Provide preview modes for:

- Desktop.
- Tablet.
- Mobile.

The preview must reflect the actual responsive website behavior.

Changing preview size must not change the saved website layout.

---

# 6. MILESTONE 4 — CLOUDFLARE MEDIA MANAGEMENT

This is a critical architectural requirement.

All images and videos must be stored and served through Cloudflare.

**Firestore must never be used to store image or video files.**

Firebase Storage must not be introduced.

The existing Cloudflare R2 bucket and CDN configuration must be reused.

### 6.1 Media library

Create a fully functional Media Library inside the CMS.

It must retrieve existing media from Cloudflare rather than from a manually maintained mock dataset.

The library must support:

- Image browsing.
- Video browsing.
- Search.
- Filtering.
- Pagination.
- File previews.
- File selection.
- File upload.
- File deletion.
- File metadata.
- File type identification.
- File size display where available.

Display media in a professional grid with consistent thumbnails.

Use pagination or cursor-based loading.

Never download every original image or video when the library opens.

Load thumbnails and metadata first.

### 6.2 Cloudflare Workers media API

Implement a secure media-management API using Cloudflare Workers and R2.

Inspect the current Cloudflare setup before choosing the exact implementation.

Use an R2 bucket binding where supported.

Implement the necessary operations:

- List objects.
- Retrieve object metadata.
- Upload objects.
- Delete objects.
- Search or filter media.
- Paginate results.
- Retrieve media information.

Use R2 pagination and cursors.

Do not repeatedly scan the entire bucket for every request.

If advanced search requires an index, evaluate Cloudflare D1 or KV and introduce one only when justified.

Do not introduce Firestore as a media catalog.

### 6.3 Direct uploads

Files must upload directly to Cloudflare R2.

Use secure, short-lived presigned upload URLs or an equivalent authenticated direct-upload mechanism.

The upload process must not route large file contents through Firestore or the Next.js application server.

Implement:

- Authentication.
- File type validation.
- File size validation.
- Secure object keys.
- Upload error handling.
- Upload progress.
- Duplicate filename protection.
- Upload completion verification.

Never expose Cloudflare account credentials, R2 secret keys, or administrative tokens to the browser.

### 6.4 Existing media

The media library must recognize the existing files already uploaded to the `mhis` bucket.

Preserve their existing keys and filenames.

Do not migrate, rename, duplicate, or re-upload existing files unnecessarily.

Use the existing CDN domain:

`cdn.rabta-eg.app`

Verify the actual URL structure and current Cloudflare configuration before implementing URL generation.

### 6.5 Media references

Firestore may store a small reference to a selected media asset, such as:

- Object key.
- Alt text.
- Optional dimensions.
- Required display properties.

Prefer the object key as the canonical reference.

Generate the CDN URL through centralized configuration.

Do not store binary content, Base64 images, or unnecessary duplicate media metadata in Firestore.

### 6.6 Media safety

Before deleting a media asset:

- Check whether it is referenced by published content or drafts.
- Warn the administrator when the asset is in use.
- Prevent accidental deletion of referenced assets unless an explicit, safe replacement workflow is implemented.

Never silently break existing website images.

---

# 7. MILESTONE 5 — FIRESTORE CONTENT ARCHITECTURE

Firestore is responsible for structured website content and publishing metadata.

It is not a media storage service.

Design a clean, typed, scalable content schema.

### Suggested logical structure

```text
Firestore
│
├── sites
│   └── mhis
│       ├── pages
│       │   └── pageId
│       │       ├── draft
│       │       └── published
│       │
│       ├── globalContent
│       │   ├── navigation
│       │   ├── footer
│       │   └── siteSettings
│       │
│       ├── revisions
│       │
│       └── publishingMetadata
```

This is a logical starting point, not a requirement to create an inefficient or excessively nested structure.

Choose the actual Firestore document structure based on query patterns, document size limits, concurrency requirements, and cost.

### Requirements

- Strong TypeScript typing.
- Schema validation.
- Consistent content structure.
- Efficient document reads.
- Controlled document writes.
- Clear version identifiers.
- Draft and published separation.
- Safe update operations.
- Protection against concurrent editing conflicts.

Do not store an entire enormous website in one Firestore document.

Do not create a separate document for every character or tiny content field.

Group related content intelligently.

Keep Firestore reads and writes predictable and minimal.

---

# 8. MILESTONE 6 — DRAFT, AUTOSAVE, AND PUBLISHING

Implement a complete publishing workflow.

### 8.1 Draft system

Administrators must be able to modify the website without affecting the public website.

Every page must have a separate working draft and published version.

Changes made in the editor must never become public automatically.

### 8.2 Autosave

Implement reliable autosaving.

Requirements:

- Local editor state updates immediately.
- Debounced Firestore writes.
- Avoid writing on every keystroke.
- Save when leaving a field where appropriate.
- Explicit Save action.
- Visible save status.
- Retry failed saves.
- Detect unsaved changes.
- Warn before navigating away when necessary.
- Protect against overwriting newer revisions.

Do not sacrifice data integrity for fewer writes.

### 8.3 Preview

Provide a preview mode showing the actual website with draft content.

Draft previews must be protected.

They must not become publicly accessible through predictable URLs.

Support previewing pages before publication.

### 8.4 Publishing

When an administrator publishes:

1. Validate the draft.
2. Check required content.
3. Verify media references.
4. Create a recoverable revision.
5. Update the published version safely.
6. Generate or update the published delivery artifacts.
7. Invalidate or refresh the appropriate caches.
8. Confirm successful publication.

Publishing one page must not unnecessarily republish every page.

Global content changes must invalidate all affected pages.

Publishing must be reliable and recoverable.

### 8.5 Version history

Implement:

- Revision creation.
- Revision timestamps.
- Editor identity.
- Revision comparison where practical.
- Restore previous revision.
- Safe restoration.
- Published version history.

Do not delete previous published versions automatically without a retention strategy.

---

# 9. MILESTONE 7 — PUBLIC WEBSITE PERFORMANCE ARCHITECTURE

Performance is a primary requirement, not a later optimization.

The public website must remain extremely fast.

The CMS must not increase the amount of work performed for ordinary visitors.

### Non-negotiable principles

1. Public visitors must never download the CMS editor bundle.
2. Public visitors must never load editor-specific libraries.
3. Public pages must not query Firestore on every request or visit.
4. Draft data must never be exposed to public visitors.
5. Media must be delivered through the existing Cloudflare CDN.
6. Published content must be served through an efficient caching strategy.

### Published content delivery

Inspect the existing Next.js deployment environment before selecting the publishing architecture.

Use an approach compatible with the actual hosting platform.

Prefer generating versioned published content snapshots that can be served through Cloudflare's caching infrastructure.

The source of truth for editable content remains Firestore.

The public delivery layer should avoid repeated database reads.

Possible implementation approaches include:

- Static generation.
- Incremental regeneration.
- On-demand cache invalidation.
- Versioned JSON content artifacts in R2.
- CDN-cached content responses.

Select the simplest reliable solution that fits the current deployment environment.

Do not introduce unnecessary infrastructure.

### Cache requirements

- Cache published content.
- Use appropriate cache-control headers.
- Support reliable invalidation after publishing.
- Avoid serving stale content indefinitely.
- Keep immutable assets cached for long periods.
- Do not invalidate unrelated pages unnecessarily.
- Handle global navigation and footer updates correctly.

### Performance targets

Aim for:

- LCP at or below 2.5 seconds.
- INP at or below 200 milliseconds.
- CLS at or below 0.1.

These are targets to validate, not claims to make without measurement.

The editor should also remain responsive while managing large pages and media libraries.

---

# 10. MILESTONE 8 — GLOBAL WEBSITE MANAGEMENT

The CMS must support global content, not just individual pages.

Administrators must be able to manage:

### Header and navigation
- Logo reference.
- Navigation labels.
- Navigation destinations.
- Dropdown items.
- Item ordering.
- Visibility where appropriate.

### Footer
- School information.
- Contact details.
- Social links.
- Navigation links.
- Copyright text.

### Global settings
- SEO defaults.
- Website metadata.
- Default social sharing image.
- Supported site-wide settings.

Preserve existing SEO implementation.

Do not overwrite manually configured metadata or structured data with generic defaults.

### Multilingual support

Inspect the existing localization architecture.

If pages support multiple languages, administrators must be able to manage each language independently.

Do not accidentally overwrite one language while editing another.

Ensure that publishing and previewing work correctly for all supported locales.

---

# 11. MILESTONE 9 — AUTHENTICATION, SECURITY, AND ADMINISTRATION

Implement a secure administrative environment.

Use the existing Firebase Authentication configuration where possible.

Requirements:

- Authenticated CMS access.
- Server-side or backend authorization.
- Role-based permissions.
- Protected administrative routes.
- Secure media API access.
- Firestore Security Rules.
- Protected draft previews.
- Input validation.
- Safe rich-text rendering.
- XSS prevention.
- Secure file upload validation.
- Proper error handling.

Do not rely on hiding buttons or client-side route guards as the only security mechanism.

Never expose service account credentials or Cloudflare secrets in frontend code.

Prepare a maintainable role model that can support multiple administrators.

---

# 12. MILESTONE 10 — PROFESSIONAL UI/UX AND DESIGN QUALITY

The CMS must look and feel like a real commercial software product.

Avoid the generic AI-generated dashboard aesthetic.

Do not create a UI consisting of:

- Randomly placed cards.
- Excessive rounded containers.
- Unnecessary gradients.
- Decorative icons everywhere.
- Oversized typography.
- Huge empty spaces.
- Excessive shadows.
- Arbitrary colors.
- Repetitive dashboard widgets.
- Unnecessary animations.

### Design direction

Build a clean, sophisticated, professional administrative application.

Use:

- Consistent spacing.
- Clear visual hierarchy.
- Restrained colors.
- Professional typography.
- Subtle borders.
- Carefully designed selection states.
- Functional contextual toolbars.
- Predictable navigation.
- Clear feedback.
- Consistent interaction patterns.

The CMS should feel intuitive to a school administrator who has no programming knowledge.

### UX requirements

Every action must provide feedback.

Examples:

- Saving.
- Saved successfully.
- Uploading.
- Upload completed.
- Upload failed.
- Publishing.
- Published successfully.
- Validation errors.
- Deletion confirmation.
- Unsaved changes.
- Connection errors.

Use skeletons where appropriate.

Avoid blocking the entire interface for minor operations.

Use confirmations for destructive actions.

Provide Undo where appropriate.

The interface must be accessible and support keyboard navigation.

Use existing design-system components where appropriate, but do not force unsuitable components into the new editor.

---

# 13. MILESTONE 11 — TESTING AND QUALITY ASSURANCE

A feature is not complete just because it renders correctly.

Test actual functionality.

### Public website tests

- All existing routes still work.
- No design regressions.
- No broken images.
- No broken videos.
- Responsive layouts remain intact.
- SEO remains intact.
- No CMS JavaScript is unnecessarily loaded publicly.
- No unexpected Firestore reads occur during normal public browsing.

### CMS tests

- Authentication works.
- Every page loads correctly.
- Element selection works.
- Inline editing works.
- Sidebar editing works.
- Images can be selected.
- Uploads work.
- Accordions can be edited.
- Repeated items can be added and deleted.
- Sections can be added and removed.
- Drag-and-drop ordering works.
- Drafts persist.
- Autosave works.
- Preview works.
- Publishing works.
- Published content updates correctly.
- Revision restoration works.
- Global content updates work.
- Multilingual content remains isolated.

### Media tests

- Existing R2 media appears.
- Pagination works.
- Search works within its documented scope.
- Uploads go directly to R2.
- CDN URLs resolve.
- Deletion checks references.
- Failed uploads are handled.
- No unnecessary full-bucket scans occur.

### Performance tests

Measure:

- Public page load performance.
- JavaScript bundle sizes.
- Firestore read/write counts.
- Media library loading performance.
- Editor interaction responsiveness.
- Cache behavior.
- Publishing latency.

Use actual measurements.

Do not claim performance improvements without evidence.

---

# 14. IMPLEMENTATION RULES

These rules apply throughout the entire project.

### Rule 1 — Work milestone by milestone

Follow the milestones in the specified order.

Do not jump directly to building the editor before completing the content architecture.

### Rule 2 — No fake functionality

Never use mock data as the final data source.

Never leave placeholder buttons.

Never simulate successful API calls.

Never implement visual-only controls that do nothing.

If a feature is displayed, it must work.

### Rule 3 — Preserve the existing website

The current public website is the source of truth for visual appearance.

Do not redesign pages or change the school's identity.

### Rule 4 — Keep architecture simple

Do not overengineer.

Do not introduce unnecessary dependencies.

Do not build an abstraction that solves problems we do not have.

Use reusable components and clean separation of concerns.

### Rule 5 — Production-quality code

Use:

- TypeScript.
- Clear naming.
- Reusable architecture.
- Strong validation.
- Error handling.
- Secure API design.
- Maintainable folder structures.
- Consistent code formatting.

Avoid `any` unless absolutely necessary and justified.

### Rule 6 — Verify every milestone

After each milestone:

1. Run relevant tests.
2. Run TypeScript checks.
3. Run linting.
4. Run the production build when appropriate.
5. Fix all introduced errors.
6. Inspect the actual implementation.
7. Update the implementation report.

Do not carry broken functionality into the next milestone.

### Rule 7 — Do not guess about infrastructure

Inspect existing configuration before changing it.

If a Cloudflare, Firebase, or deployment setting is missing, identify the exact requirement.

Do not invent credentials, environment variables, or deployment capabilities.

### Rule 8 — Keep documentation updated

Maintain:

- CMS architecture documentation.
- Content schema documentation.
- Component registry documentation.
- API documentation.
- Environment variable documentation.
- Deployment instructions.
- Media management documentation.

---

# 15. MILESTONE EXECUTION STRATEGY

Execute the project in the following order:

| Milestone | Deliverable |
|---|---|
| 1 | Complete removal of the old CMS |
| 2 | Website audit and content architecture |
| 3 | Component registry and content schemas |
| 4 | Visual editor and selection system |
| 5 | Contextual sidebar and inline editing |
| 6 | Cloudflare Media Library and API |
| 7 | Firestore draft and content management |
| 8 | Autosave and version history |
| 9 | Preview and publishing engine |
| 10 | Public content delivery and caching |
| 11 | Global settings and multilingual management |
| 12 | Authentication, security, and permissions |
| 13 | Complete testing and optimization |
| 14 | Production readiness and documentation |

You may subdivide a milestone into smaller technical tasks when necessary.

Do not merge milestones just to finish faster.

You may execute the milestones continuously without waiting for manual approval after every one, provided there are no unresolved blockers or destructive decisions beyond the agreed scope.

If an essential credential, external permission, or deployment configuration is missing, implement all independent work first and clearly identify the blocker instead of pretending the feature works.

---

# 16. DEFINITION OF DONE

The project is considered complete only when all of the following are true:

- The old experimental CMS has been removed.
- The original public website is preserved.
- Every intended page is manageable through the CMS.
- The editor renders the actual website components.
- Administrators can edit content directly.
- Administrators can manage sections and repeated items.
- The contextual sidebar works correctly.
- The Cloudflare Media Library retrieves actual existing media.
- Uploads go directly to R2.
- No media files are stored in Firestore.
- Drafts are separate from published content.
- Autosave is reliable.
- Preview is functional and protected.
- Publishing works end to end.
- Version history and restoration work.
- Public pages do not depend on Firestore reads for every visitor.
- CDN caching and invalidation work correctly.
- Authentication and authorization are secure.
- The interface is professional and intuitive.
- There are no fake buttons or unfinished placeholder features.
- TypeScript, lint, and production builds pass.
- Critical functionality has been tested.
- Deployment and configuration instructions are documented.

---

# 17. FINAL INSTRUCTION

Treat this project as if you were building a commercial CMS for an international school that will be used by real administrators every day for years.

Do not optimize for the fastest implementation.

Optimize for:

1. Reliability.
2. Performance.
3. Low operating costs.
4. Excellent user experience.
5. Maintainability.
6. Security.
7. Ease of future expansion.

The CMS should be powerful internally but extremely simple externally.

An administrator should not need to understand databases, APIs, React components, HTML, CSS, or programming to manage the website.

The experience should be intuitive enough that editing a page, replacing a photo, changing a paragraph, adding an accordion item, or publishing a complete page feels natural.

**Start with Milestone 1: inspect the repository, identify and completely remove the old experimental CMS, preserve the public website, and verify the project before proceeding.**

Do not start implementing the new editor until the old CMS removal and initial verification are complete.

Work carefully, implement real functionality, test everything, and never declare a milestone complete based only on the appearance of its UI.

The final result must be a genuinely production-ready MHIS Visual CMS.