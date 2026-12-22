"use client";

import Script from "next/script";

import { ArrowLink } from "@/components/ui/ArrowLink";

const socialLinks = [
  {
    label: "Instagram: @MHIS",
    href: "https://www.instagram.com/mhis.school/",
    external: true,
  },
  {
    label: "MHIS on Facebook",
    href: "https://www.facebook.com/MHISAbaba",
    external: true,
  },
  {
    label: "MHIS on LinkedIn",
    href: "https://www.linkedin.com/company/manaret-heliopolis-international-school/",
    external: true,
  },
] as const;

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
              Click the buttons to visit MHIS social media pages. Scroll down to see our latest Instagram updates.
            </p>
          </header>

          <div className="social-media-accounts__actions">
            {socialLinks.map((link) => (
              <ArrowLink
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
              >
                {link.label}
              </ArrowLink>
            ))}
          </div>
        </div>
      </section>

      <section className="social-media-feed" aria-labelledby="social-media-feed-title">
        <div className="social-media-feed__inner">
          <header className="social-media-feed__header">
            <h2 id="social-media-feed-title" className="social-media-feed__title">
              Follow MHIS on Instagram
            </h2>
          </header>

          <div className="social-media-feed__embed">
            <ul
              className="juicer-feed"
              data-columns="4"
              data-feed-id="268621"
              data-filter="779075,460867,455504"
              data-per="12"
              data-style="user"
            >
              <noscript>
                <a href="https://www.instagram.com/mhis.school/" target="_blank" rel="noopener noreferrer">
                  View MHIS on Instagram
                </a>
              </noscript>
            </ul>
          </div>
        </div>

        <Script src="https://www.juicer.io/embed.js" strategy="lazyOnload" />
      </section>
    </div>
  );
}
