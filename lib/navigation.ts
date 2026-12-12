export type NavigationItem = {
  readonly label: string;
  readonly href: string;
  readonly children?: readonly NavigationItem[];
};

export type HeaderAction = {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
};

export type FooterLinkGroup = {
  readonly label: string;
  readonly links: readonly NavigationItem[];
};

export const siteNavigation = [
  { label: "Home", href: "/" },
  {
    label: "Explore",
    href: "/explore/",
    children: [
      { label: "Our School", href: "/explore/our-school/" },
      { label: "Mission, Vision & Values", href: "/explore/ics-way/" },
      { label: "History", href: "/explore/history/" },
      { label: "Leadership", href: "/explore/leadership/" },
      { label: "Governance", href: "/explore/governance/" },
      { label: "Safeguarding", href: "/explore/safeguarding/" },
    ],
  },
  {
    label: "Join",
    href: "/join/",
    children: [
      {
        label: "Admissions",
        href: "/join/admissions/",
        children: [
          { label: "Tuition", href: "/join/admissions/tuition/" },
        ],
      },
      { label: "Careers", href: "/join/careers/" },
    ],
  },
  {
    label: "Learn",
    href: "/learn/",
    children: [
      { label: "Elementary School", href: "/learn/elementary/" },
      { label: "Middle School", href: "/learn/middle-school/" },
      {
        label: "High School",
        href: "/learn/high-school/",
        children: [
          {
            label: "University Representative",
            href: "/learn/high-school/university-representative/",
          },
        ],
      },
      {
        label: "International Baccalaureate",
        href: "/learn/ib/",
      },
      {
        label: "Student Support Services",
        href: "/learn/student-support/",
      },
      { label: "Service Learning", href: "/learn/service-learning/" },
      { label: "Scholarship", href: "/learn/scholarship/" },
    ],
  },
  {
    label: "Experience",
    href: "/experience/",
    children: [
      { label: "Activities", href: "/experience/activities/" },
      { label: "Our Campus", href: "/experience/our-campus/" },
      {
        label: "Parent Community",
        href: "/experience/parent-community/",
      },
      { label: "Host Country", href: "/experience/host-country/" },
      { label: "Trips & Travel", href: "/experience/trips/" },
    ],
  },
  {
    label: "Connect",
    href: "/connect/",
    children: [
      { label: "Alumni", href: "/connect/alumni/" },
      {
        label: "School News",
        href: "/connect/news-stories/",
        children: [
          { label: "MHIS News", href: "/connect/news-stories/ics-news/" },
        ],
      },
      { label: "Social Media", href: "/connect/social-media/" },
      { label: "Contact", href: "/connect/contact/" },
    ],
  },
] as const satisfies readonly NavigationItem[];

export const utilityNavigation = [
  { label: "Calendar", href: "/calendar/" },
  { label: "Search", href: "/search-results/" },
  { label: "Login", href: "/login/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  {
    label: "Accessibility Statement",
    href: "/accessibility-statement/",
  },
  { label: "Site Map", href: "/site-map/" },
] as const satisfies readonly NavigationItem[];

export const headerActions = [
  { label: "Apply", href: "/nav-cta-header-apply/" },
  { label: "Careers", href: "/nav-cta-header-careers/" },
  { label: "Portal", href: "/nav-cta-header-portal/" },
  { label: "Calendar", href: "/calendar/" },
] as const satisfies readonly HeaderAction[];

export const footerLinkGroups = [
  {
    label: "Visit",
    links: [
      { label: "Admissions", href: "/join/admissions/" },
      { label: "Calendar", href: "/calendar/" },
      { label: "Contact", href: "/connect/contact/" },
    ],
  },
  {
    label: "Information",
    links: [
      { label: "Accessibility", href: "/accessibility-statement/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Site Map", href: "/site-map/" },
    ],
  },
] as const satisfies readonly FooterLinkGroup[];

export const accreditationNames = [
  "IB",
  "CIS",
  "MSA",
  "AISA",
  "College Board",
  "SENIA",
  "SPAN",
] as const;

export const socialLinks = [
  { label: "Facebook", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
] as const;
