import { mediaUrl } from "@/lib/media";
export type PartnerLogoGroup = "primary" | "language" | "partner";
export type PartnerLogoDisplaySize = "medium" | "large" | "extra-large";

export type PartnerLogo = {
  readonly src: string;
  /** Accessible name for the partner, used for the linked footer logos. */
  readonly alt: string;
  /** External destination opened in a new tab from the footer. */
  readonly href?: string;
  /** Display width at the component's 60px logo height. */
  readonly width: number;
  /** Display height, capped at 60px. */
  readonly height: number;
  readonly group?: PartnerLogoGroup;
  readonly displaySize?: PartnerLogoDisplaySize;
  readonly footerOrder?: number;
};

/**
 * Partner and university logos shown in the home-page marquee and footer.
 *
 * Widths are derived from each file's aspect ratio so the optimized
 * Next/Image output matches the rendered 60px logo strip.
 */
export const partnerLogos: readonly PartnerLogo[] = [
  {
    src: mediaUrl("/images/partners/aedk-egyptisch-deutsches-kulturzentrum.png"),
    alt: "ÄDK Egyptian-German Cultural Centre",
    href: "https://www.adkcentral.com/",
    width: 180,
    height: 60,
    group: "language",
    displaySize: "medium",
    footerOrder: 4,
  },
  {
    src: mediaUrl("/images/partners/DelfDalf.png"),
    alt: "DELF and DALF French language diplomas",
    href: "https://www.ifegypte.com/en/french-course-certifications-diplomas/our-certifications-diplomas/#/",
    width: 64,
    height: 60,
    group: "language",
    displaySize: "medium",
    footerOrder: 3,
  },
  {
    src: mediaUrl("/images/partners/IB-Continuum-logo-no-Career.png"),
    alt: "International Baccalaureate",
    href: "https://www.ibo.org/",
    width: 143,
    height: 60,
    group: "primary",
    displaySize: "extra-large",
    footerOrder: 1,
  },
  {
    src: mediaUrl("/images/partners/idFliSa-RF_logos.png"),
    alt: "Cognia",
    href: "https://www.cognia.org/",
    width: 262,
    height: 58,
    group: "primary",
    displaySize: "large",
    footerOrder: 2,
  },
  {
    src: mediaUrl("/images/partners/next-era-logo.png"),
    alt: "Next Era Education",
    href: "https://nexteraeducation.net/",
    width: 107,
    height: 60,
    group: "partner",
    displaySize: "medium",
    footerOrder: 5,
  },
  {
    src: mediaUrl("/images/partners/skill-code.png"),
    alt: "Skill Code",
    href: "https://skill-code.com/",
    width: 78,
    height: 60,
    group: "partner",
    displaySize: "medium",
    footerOrder: 6,
  },
  {
    src: mediaUrl("/images/partners/Tadweerah_Logo.png"),
    alt: "Tadweer",
    href: "https://tadweeracorp.com/",
    width: 95,
    height: 60,
    group: "partner",
    displaySize: "medium",
    footerOrder: 7,
  },
];
