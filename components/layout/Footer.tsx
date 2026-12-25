import Link from "next/link";
import { DecorativeRibbon } from "@/components/ui/DecorativeRibbon";
import { partnerLogos } from "@/lib/constants/partners";
import { PartnerLogoStrip } from "@/components/ui/PartnerLogoStrip";
import { siteContent } from "@/lib/constants/site";
type SocialIconName = "facebook" | "instagram" | "linkedin" | "portal";

const utilityLinks = [
  { label: "Admissions", href: "/join/admissions/" },
  { label: "Tuition", href: "/join/admissions/tuition/" },
  { label: "Contact", href: "/connect/contact/" },
  { label: "Parent Portal", href: "/parentportal/" },
  { label: "Search", href: "/search-results/" },
] as const;

const socialLinks: readonly {
  label: string;
  href: string;
  icon: SocialIconName;
  external?: boolean;
}[] = [
  {
    label: "Facebook",
    href: siteContent.facebookUrl,
    icon: "facebook",
    external: true,
  },
  {
    label: "Instagram",
    href: siteContent.instagramUrl,
    icon: "instagram",
    external: true,
  },
  {
    label: "LinkedIn",
    href: siteContent.linkedinUrl,
    icon: "linkedin",
    external: true,
  },
  { label: "Parent Portal", href: "/parentportal/", icon: "portal" },
];

function SocialIcon({ name }: { name: SocialIconName }) {
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true" focusable="false">
        <path d="M14.25 21v-8h2.7l.4-3.1h-3.1V7.92c0-.9.25-1.52 1.55-1.52h1.66V3.62c-.29-.04-1.28-.12-2.43-.12-2.4 0-4.04 1.46-4.04 4.14V9.9H8.28V13h2.71v8h3.26Z" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.8]" aria-hidden="true" focusable="false">
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true" focusable="false">
        <path d="M5.2 8.5H2.1V21h3.1V8.5Zm.2-3.9c0-1-.8-1.8-1.8-1.8S1.8 3.6 1.8 4.6s.8 1.8 1.8 1.8 1.8-.8 1.8-1.8ZM21.9 13.83c0-3.77-2.01-5.52-4.69-5.52-2.16 0-3.13 1.19-3.67 2.03V8.5h-3.1V21h3.1v-6.2c0-1.64.31-3.23 2.34-3.23 2 0 2.03 1.88 2.03 3.34V21H21v-7.17h.9Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.8]" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.8 12h16.4M12 3.5c2.1 2.35 3.2 5.18 3.2 8.5s-1.1 6.15-3.2 8.5c-2.1-2.35-3.2-5.18-3.2-8.5S9.9 5.85 12 3.5Z" />
    </svg>
  );
}


const footerTitleClassName =
  "m-0 mb-3 font-display text-[clamp(22px,2.4vw,29px)] font-normal leading-[1.5] tracking-[0.48px] text-brand";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-wash px-6 pb-[140px] pt-[clamp(46px,9.5vw,76px)] text-ink min-[800px]:px-10 min-[800px]:pb-[161px] min-[800px]:pt-[clamp(76px,7vw,90px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[url('https://cdn.rabta-eg.app/images/mhis-campus-exterior.jpg')] bg-cover bg-center bg-no-repeat opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-brand-wash/55"
      />
      <DecorativeRibbon position="bottom" backgroundClassName="bg-brand-wash" assetPath="/assets/elementary-ribbon-pattern.svg" />

      <div className="relative z-[1] mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col gap-0 min-[800px]:grid min-[800px]:grid-cols-[minmax(325px,446px)_minmax(120px,1fr)_minmax(290px,480px)] min-[800px]:gap-10">
          <section className="mb-[39px] min-[800px]:mb-5" aria-labelledby="footer-school-name">
            <h2 id="footer-school-name" className={footerTitleClassName}>
              Manaret Heliopolis International School
            </h2>

            <address className="m-0 font-ui text-[clamp(14px,1.4vw,16px)] font-bold not-italic leading-[2.1]">
              {siteContent.address}
            </address>

            <div className="mt-[18px] font-ui text-[clamp(14px,1.4vw,16px)] font-bold leading-[2.1]">
              <a className="underline decoration-ink underline-offset-[0.1875em] transition-colors duration-fast hover:decoration-transparent focus-visible:decoration-transparent" href={`mailto:${siteContent.email}`}>
                {siteContent.email}
              </a>
              <p className="m-0 mt-3">
                <a className="no-underline hover:underline" href={siteContent.phonePrimaryHref}>
                  {siteContent.phonePrimary}
                </a>
                <br />
                <a className="no-underline hover:underline" href={siteContent.phoneSecondaryHref}>
                  {siteContent.phoneSecondary}
                </a>
                <br />
                <a className="no-underline hover:underline" href={siteContent.phoneMobileHref}>
                  {siteContent.phoneMobile}
                </a>
              </p>
            </div>

            <nav className="mt-6" aria-label="Social media">
              <ul className="m-0 flex list-none flex-wrap gap-[6px] p-0">
                {socialLinks.map((socialLink) => (
                  <li key={socialLink.label}>
                    <a
                      className="group relative grid h-[46px] w-[46px] place-items-center rounded-full bg-ink text-white no-underline outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-brand-wash"
                      href={socialLink.href}
                      aria-label={socialLink.label}
                      target={socialLink.external ? "_blank" : undefined}
                      rel={socialLink.external ? "noopener noreferrer" : undefined}
                    >
                      <span className="absolute inset-0 grid place-items-center rounded-full bg-ink text-white transition-[background-color,transform,color] duration-fast group-hover:scale-[0.935] group-hover:bg-brand-wash group-hover:text-ink group-focus-visible:scale-[0.935] group-focus-visible:bg-brand-wash group-focus-visible:text-ink">
                        <SocialIcon name={socialLink.icon} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          <nav className="mb-8 w-full min-[800px]:mb-0 min-[800px]:max-w-[122px] min-[800px]:justify-self-center" aria-labelledby="footer-utility-title">
            <h2 id="footer-utility-title" className={footerTitleClassName}>
              Utility Links
            </h2>
            <ul className="m-0 flex list-none flex-wrap gap-x-[15px] p-0 min-[800px]:block">
              {utilityLinks.map((link) => (
                <li key={link.href} className="min-[800px]:pb-px">
                  <Link
                    className="block px-[5px] py-[5px] font-ui text-[13px] font-semibold leading-[1.6] text-ink underline decoration-transparent underline-offset-[0.3125em] transition-[color,text-decoration-color] duration-fast hover:decoration-ink focus-visible:decoration-ink"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="w-full max-w-[320px] min-[800px]:max-w-[343px] min-[800px]:justify-self-end" aria-label="Partners">
            <PartnerLogoStrip items={partnerLogos} variant="footer" />
          </nav>
        </div>
      </div>

      <a
        className="absolute bottom-[13px] right-3 z-[2] font-ui text-xs leading-[1.4] text-ink no-underline transition-colors duration-fast hover:underline focus-visible:underline min-[800px]:right-0"
        href="https://omar-gad.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
      >
        Powered by Omar Gad
      </a>
    </footer>
  );
}
