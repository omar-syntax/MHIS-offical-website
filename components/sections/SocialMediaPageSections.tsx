"use client";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { socialLinks } from "@/lib/navigation";

export function SocialMediaPageSections() {
  return (
    <div className="social-media-page-sections">
      <section className="social-media-accounts" aria-labelledby="social-media-accounts-title">
        <div className="social-media-accounts__inner">
          <header className="social-media-accounts__header">
            <h2 id="social-media-accounts-title" className="social-media-accounts__title">
              MHIS Social Media Accounts
            </h2>
            <p className="social-media-accounts__intro">
              Follow Manaret Heliopolis International School on our official social media channels for news, events, and updates from our school community.
            </p>
          </header>

          <div className="social-media-accounts__actions">
            {socialLinks.map((link) => (
              <ArrowLink
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                MHIS on {link.label}
              </ArrowLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
