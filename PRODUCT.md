# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Existing: Next.js 15 App Router, TypeScript, Tailwind CSS v4, Framer Motion. CMS data layer is local and persistent for this build, isolated behind an adapter so Firebase Auth + Firestore can replace it without changing the admin UI.

## Users

- **School administrators (primary CMS users):** non-technical MHIS staff who publish and maintain every page and content module without developer help. They work in short, frequent sessions between school duties and need confident, reversible actions.
- **Content editors:** create and edit drafts, cannot delete pages.
- **Media managers:** work only in the media library.
- **Super admins:** own pages, content, users, and site settings.
- **Public audiences served by the CMS output:** prospective parents, current parents, students, and general visitors/media.

## Product Purpose

The official website and bespoke CMS for Manaret Heliopolis International School, a private IB World School in Nasr City, Cairo. The CMS gives the school full independence over website content: create, edit, draft, preview, publish, archive, and restore pages and modules without developer intervention. Success means a new page can be published in under ten minutes and existing content updated in under three, with no loss of institutional trust or brand consistency.

## Positioning

A hybrid Template + Section Builder built for one school's real information architecture: every page starts from a fixed template that protects the brand and page purpose, while admins add, reorder, and configure optional sections with live preview. It is not a generic website builder; templates, section types, navigation, and editorial guardrails are modelled on MHIS's actual site map and IB programme story.

## Operating Context

- Staff work on desktop and tablet during the school day; the public site is mobile-first.
- Publishing cadence follows the school calendar: admissions cycles, term news, events, careers, and governance documents.
- Content is authored in English for an international-school audience in Egypt.
- The site map is fixed and generated from `lib/navigation.ts`; CMS pages slot into that hierarchy.
- Roles are explicit: Super Admin, Content Editor, Media Manager.
- Editorial workflow is Draft → Published → Archived, with 30-second autosave, version history, restore, and 30-day soft delete.

## Capabilities and Constraints

Confirmed CMS modules: dashboard, pages manager with template selector and section builder, news manager, events manager, gallery manager (albums), staff manager, careers manager, documents manager, media library, website settings, and user/role management. Templates: Standard, Programme, Landing, News Article, Event, Gallery. Section types: Hero, Rich Text, Image + Text, Stats Row, Features Grid, Tabs, Accordion, Image Gallery, Video, Documents List, CTA Banner, Staff Grid, Latest News (dynamic), Open Positions (dynamic). Editor requirements: two-panel live preview, desktop/tablet/mobile preview modes, drag-and-drop section reorder, draft/publish/archive, autosave, version history and restore, soft delete.

Constraints for this build: no Firebase project credentials are available; persistence is local to the browser and the data layer must remain swappable. Public-site integration is not rewritten in this pass. No fabricated institutional claims, quotes, staff names, or statistics beyond the PRD and existing site content. CMS runs at `/admin`; the public site chrome must not wrap admin screens.

## Brand Commitments

Existing MHIS identity and design tokens in `app/globals.css` are binding: teal brand family, ink neutrals, Times New Roman display/body, Century Gothic UI stack, 5px spacing base, square-leaning radii, 300ms/400ms motion, diamond ornament and ribbon motifs, and the site's existing logo and imagery. Flag red/gold remain reserved for the public header flag CTA and are not CMS chrome.

## Evidence on Hand

`PRD.txt` (full product, design-system, module, and workflow specification); `lib/navigation.ts` (complete site hierarchy); `app/globals.css` (design tokens); existing public components and page sections; `public/images` (campus, classroom, athletics, leadership, and partner imagery); `public/assets` (logo-adjacent SVG ornaments); `lib/constants/site.ts` and `partners.ts`. No real CMS database, analytics figures, testimonials, or media metadata exist yet; demo records must be labelled as sample content.

## Product Principles

1. **Protect the institution.** Templates and editorial structure keep every page on-brand and credible; the tool never invites a broken page.
2. **Independence without fear.** Reversible actions, clear status, and plain-language feedback let non-technical staff move quickly.
3. **Content first.** Preview shows the real page, not a form; every control exists to get a true page published.
4. **One system across the suite.** The same component vocabulary, tokens, and interaction rules govern every admin module.
5. **Calm density.** Show the information staff need in a scan, and hide the rest until it is relevant.

## Accessibility & Inclusion

WCAG 2.1 AA on all CMS text and controls; visible focus on every interactive element; full keyboard operation for navigation, editing, reordering, and dialogs; semantic landmarks and headings; no horizontal scroll from 360px upward; non-colour status cues; respect for `prefers-reduced-motion`.
