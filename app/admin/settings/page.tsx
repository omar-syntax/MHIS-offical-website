"use client";

import { useState } from "react";

import { useCms } from "@/lib/cms/store";
import { downloadJson, formatBytes, formatDate, relativeTime, uid } from "@/lib/cms/format";
import { seedData } from "@/lib/cms/seed";
import type { WebsiteSettings } from "@/lib/cms/types";
import { AccessDenied } from "@/components/admin/AccessDenied";
import { Button, ButtonLink, IconButton } from "@/components/admin/Button";
import { ConfirmDialog } from "@/components/admin/Drawer";
import { Input, Textarea } from "@/components/admin/Field";
import { Icon } from "@/components/admin/Icon";
import { TagField } from "@/components/admin/MediaFields";
import { Badge } from "@/components/admin/StatusBadge";

const clone = (settings: WebsiteSettings): WebsiteSettings => JSON.parse(JSON.stringify(settings)) as WebsiteSettings;

const roleCards = [
  {
    name: "Super Admin",
    body: "Full access to pages, content, media, settings, and user roles.",
    caps: ["Publish", "Delete", "Settings", "Users"],
  },
  {
    name: "Content Editor",
    body: "Writes and publishes content. Cannot delete records or change system settings.",
    caps: ["Pages", "News", "Events", "Media"],
  },
  {
    name: "Media Manager",
    body: "Works in the Media Library and dashboard only. No page or story editing.",
    caps: ["Upload", "Tag", "Alt text", "Library"],
  },
];

export default function AdminSettingsPage() {
  const { db, can, updateSettings, resetDemoData } = useCms();
  const canManage = can("settings:manage");
  const [draft, setDraft] = useState<WebsiteSettings>(() => clone(db.settings));
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [resetOpen, setResetOpen] = useState(false);

  if (!canManage) {
    return (
      <AccessDenied
        title="Website settings are restricted"
        body="Only a Super Admin can change school identity, contact details, and other site-wide settings. Switch to the Super Admin demo role from the account menu."
        href="/admin/"
        label="Back to dashboard"
        icon="settings"
      />
    );
  }

  const dirty = JSON.stringify(draft) !== JSON.stringify(db.settings);
  const mediaBytes = db.media.filter((asset) => !asset.deletedAt).reduce((sum, asset) => sum + asset.size, 0);
  const quota = 50 * 1024 * 1024;
  const percent = Math.min(100, Math.round((mediaBytes / quota) * 100));

  const patch = (values: Partial<WebsiteSettings>) => setDraft((current) => ({ ...current, ...values }));

  const save = () => {
    updateSettings(draft);
    setSavedAt(new Date().toISOString());
  };

  const discard = () => {
    setDraft(clone(db.settings));
    setSavedAt(null);
  };

  const reset = () => {
    resetDemoData();
    setDraft(clone(seedData.settings));
    setSavedAt(null);
  };

  return (
    <>
      <header className="cms-page-head">
        <div className="cms-page-head__main">
          <p className="cms-eyebrow">System</p>
          <h1 className="cms-page-head__title">Website settings</h1>
          <p className="cms-page-head__lead">
            School identity, contact details, office hours, social profiles, and the site-wide details families see in the
            footer and on contact pages.
          </p>
        </div>
        <div className="cms-head-actions">
          <span className="cms-head-note">
            <Icon name="clock" size={13} /> Published {relativeTime(db.settings.lastPublishedAt)}
          </span>
          <ButtonLink href="/" external variant="default" icon="external">
            View site
          </ButtonLink>
        </div>
      </header>

      <div className="cms-settings-layout">
        <div className="cms-settings-col">
          <section className="cms-panel cms-settings-section" aria-labelledby="identity-title">
            <div className="cms-settings-section__head">
              <span className="cms-settings-section__icon">
                <Icon name="home" size={16} />
              </span>
              <div>
                <h2 id="identity-title">School identity</h2>
                <p>The name, short name, and positioning used across the public site.</p>
              </div>
            </div>
            <div className="cms-form-grid">
              <Input
                label="School name"
                value={draft.schoolName}
                onChange={(event) => patch({ schoolName: event.target.value })}
                wrapClassName="cms-field--full"
              />
              <Input label="Short name" value={draft.shortName} onChange={(event) => patch({ shortName: event.target.value })} />
              <Input label="Tagline" value={draft.tagline} onChange={(event) => patch({ tagline: event.target.value })} />
              <TagField
                label="Accreditations"
                value={draft.accreditations}
                onChange={(accreditations) => patch({ accreditations })}
                hint="Shown as a row of marks in the footer. Press Enter to add each one."
              />
            </div>
          </section>

          <section className="cms-panel cms-settings-section" aria-labelledby="contact-title">
            <div className="cms-settings-section__head">
              <span className="cms-settings-section__icon">
                <Icon name="phone" size={16} />
              </span>
              <div>
                <h2 id="contact-title">Contact details</h2>
                <p>How families reach the school, and where to find it.</p>
              </div>
            </div>
            <div className="cms-form-grid">
              <Input
                label="Main email"
                type="email"
                value={draft.email}
                onChange={(event) => patch({ email: event.target.value })}
              />
              <Input
                label="Primary phone"
                type="tel"
                value={draft.phonePrimary}
                onChange={(event) => patch({ phonePrimary: event.target.value })}
              />
              <Input
                label="Secondary phone"
                type="tel"
                value={draft.phoneSecondary}
                onChange={(event) => patch({ phoneSecondary: event.target.value })}
              />
              <div className="cms-field--full" />
              <Textarea
                label="Address"
                rows={3}
                value={draft.address}
                onChange={(event) => patch({ address: event.target.value })}
                wrapClassName="cms-field--full"
              />
              <Input
                label="Map embed URL"
                type="url"
                value={draft.mapEmbed}
                onChange={(event) => patch({ mapEmbed: event.target.value })}
                wrapClassName="cms-field--full"
                hint="Used for the map on the contact page."
              />
            </div>
          </section>

          <section className="cms-panel cms-settings-section" aria-labelledby="hours-title">
            <div className="cms-settings-section__head">
              <span className="cms-settings-section__icon">
                <Icon name="clock" size={16} />
              </span>
              <div>
                <h2 id="hours-title">Office hours</h2>
                <p>Term-time opening hours shown in the footer and on the contact page.</p>
              </div>
            </div>
            <div className="cms-field">
              <span className="cms-label">Weekly hours</span>
              <div className="cms-repeat-list">
                {draft.hours.map((row, index) => (
                  <div className="cms-repeat-row" key={row.id}>
                    <Input
                      aria-label={`Days for hours row ${index + 1}`}
                      value={row.days}
                      placeholder="Sunday – Wednesday"
                      onChange={(event) =>
                        patch({
                          hours: draft.hours.map((item) =>
                            item.id === row.id ? { ...item, days: event.target.value } : item,
                          ),
                        })
                      }
                    />
                    <Input
                      aria-label={`Hours for hours row ${index + 1}`}
                      value={row.time}
                      placeholder="7:45 AM – 2:30 PM"
                      onChange={(event) =>
                        patch({
                          hours: draft.hours.map((item) =>
                            item.id === row.id ? { ...item, time: event.target.value } : item,
                          ),
                        })
                      }
                    />
                    <IconButton
                      icon="trash"
                      label={`Remove hours row ${index + 1}`}
                      variant="danger"
                      onClick={() => patch({ hours: draft.hours.filter((item) => item.id !== row.id) })}
                    />
                  </div>
                ))}
              </div>
              <Button
                size="sm"
                variant="ghost"
                icon="plus"
                onClick={() => patch({ hours: [...draft.hours, { id: uid("hours"), days: "", time: "" }] })}
              >
                Add hours row
              </Button>
            </div>
          </section>

          <section className="cms-panel cms-settings-section" aria-labelledby="social-title">
            <div className="cms-settings-section__head">
              <span className="cms-settings-section__icon">
                <Icon name="globe" size={16} />
              </span>
              <div>
                <h2 id="social-title">Social profiles</h2>
                <p>Links shown in the footer. Use full URLs, including https://.</p>
              </div>
            </div>
            <div className="cms-field">
              <span className="cms-label">Profiles</span>
              <div className="cms-repeat-list">
                {draft.social.map((row, index) => (
                  <div className="cms-social-row" key={row.id}>
                    <Input
                      aria-label={`Social network for profile ${index + 1}`}
                      value={row.label}
                      placeholder="Instagram"
                      onChange={(event) =>
                        patch({
                          social: draft.social.map((item) =>
                            item.id === row.id ? { ...item, label: event.target.value } : item,
                          ),
                        })
                      }
                    />
                    <Input
                      aria-label={`URL for profile ${index + 1}`}
                      type="url"
                      value={row.href}
                      placeholder="https://…"
                      onChange={(event) =>
                        patch({
                          social: draft.social.map((item) =>
                            item.id === row.id ? { ...item, href: event.target.value } : item,
                          ),
                        })
                      }
                    />
                    <IconButton
                      icon="trash"
                      label={`Remove social profile ${index + 1}`}
                      variant="danger"
                      onClick={() => patch({ social: draft.social.filter((item) => item.id !== row.id) })}
                    />
                  </div>
                ))}
              </div>
              <Button
                size="sm"
                variant="ghost"
                icon="plus"
                onClick={() => patch({ social: [...draft.social, { id: uid("social"), label: "", href: "" }] })}
              >
                Add social profile
              </Button>
            </div>
          </section>

          <div className="cms-settings-savebar">
            <span className="cms-settings-savebar__note">
              {dirty
                ? "You have unsaved changes to site-wide settings."
                : savedAt
                  ? `Saved ${relativeTime(savedAt)}.`
                  : "All settings are up to date."}
            </span>
            <Button onClick={discard} disabled={!dirty}>
              Discard
            </Button>
            <Button variant="primary" icon="save" onClick={save} disabled={!dirty}>
              Save settings
            </Button>
          </div>
        </div>

        <div className="cms-settings-col">
          <section className="cms-panel cms-settings-section" aria-labelledby="publish-title">
            <div className="cms-settings-section__head">
              <span className="cms-settings-section__icon">
                <Icon name="checkCircle" size={16} />
              </span>
              <div>
                <h2 id="publish-title">Publishing</h2>
                <p>The public site state at a glance.</p>
              </div>
            </div>
            <div className="cms-health">
              <div className="cms-health__row">
                <span className="cms-health__label">Last published</span>
                <span className="cms-health__value">{formatDate(db.settings.lastPublishedAt)}</span>
              </div>
              <div className="cms-health__row">
                <span className="cms-health__label">Published pages</span>
                <span className="cms-health__value">
                  {db.pages.filter((page) => page.status === "published" && !page.deletedAt).length}
                </span>
              </div>
              <div className="cms-health__row">
                <span className="cms-health__label">News stories</span>
                <span className="cms-health__value">
                  {db.news.filter((story) => story.status === "published" && !story.deletedAt).length}
                </span>
              </div>
            </div>
            <div className="cms-demo-card__actions">
              <ButtonLink href="/admin/pages/?status=draft" variant="soft" icon="edit">
                Review drafts
              </ButtonLink>
              <ButtonLink href="/admin/media/" variant="soft" icon="media">
                Open Media Library
              </ButtonLink>
            </div>
          </section>

          <section className="cms-panel cms-demo-card" aria-labelledby="roles-title">
            <h3 id="roles-title">Roles in this demo</h3>
            <p>Role-based access keeps content work deliberate. Switch roles from the account menu to try each view.</p>
            <div className="cms-role-grid" style={{ gridTemplateColumns: "1fr", marginTop: 12, marginBottom: 0 }}>
              {roleCards.map((role) => (
                <div key={role.name} className="cms-role-card">
                  <h3>{role.name}</h3>
                  <p>{role.body}</p>
                  <div className="cms-role-card__caps">
                    {role.caps.map((cap) => (
                      <Badge key={cap} tone="neutral">
                        {cap}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="cms-demo-card__actions">
              <ButtonLink href="/admin/users/" variant="soft" icon="userCog">
                Manage users &amp; roles
              </ButtonLink>
            </div>
          </section>

          <section className="cms-panel cms-demo-card" aria-labelledby="storage-title">
            <h3 id="storage-title">Local demo storage</h3>
            <p>
              Media is stored in this browser using localStorage. Clearing site data or resetting the demo removes local
              uploads.
            </p>
            <div className="cms-storage">
              <div className="cms-storage__bar">
                <div className="cms-storage__fill" style={{ width: `${percent}%` }} />
              </div>
              <div className="cms-storage__meta">
                <span>{formatBytes(mediaBytes)} of 50 MB</span>
                <span>{percent}%</span>
              </div>
            </div>
            <div className="cms-demo-card__actions">
              <Button icon="download" onClick={() => downloadJson(db, "mhis-content-export.json")}>
                Export content as JSON
              </Button>
              <Button variant="danger" icon="refresh" onClick={() => setResetOpen(true)}>
                Reset demo content
              </Button>
            </div>
          </section>

          <section className="cms-panel cms-demo-card" aria-labelledby="accounts-title">
            <h3 id="accounts-title">Demo accounts</h3>
            <p>Seeded accounts for this preview. Passwords are shown on the sign-in screen.</p>
            <div className="cms-media-detail__meta" style={{ marginTop: 12 }}>
              <span>
                Super Admin <strong>admin@mhischool.net</strong>
              </span>
              <span>
                Content Editor <strong>editor@mhischool.net</strong>
              </span>
              <span>
                Media Manager <strong>media@mhischool.net</strong>
              </span>
              <span>
                Auth model <strong>Local demo · Firebase-ready</strong>
              </span>
            </div>
          </section>
        </div>
      </div>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={() => {
          reset();
        }}
        title="Reset all demo content?"
        body="Pages, stories, events, staff, documents, users, settings, and local uploads will return to their seeded state. Any changes made in this browser will be lost."
        confirmLabel="Reset demo content"
      />
    </>
  );
}
