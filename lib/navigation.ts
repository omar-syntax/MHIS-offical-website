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
      { label: "Mission, Vision & Values", href: "/explore/our-values/" },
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
            label: "University Guidance",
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
          { label: "MHIS News", href: "/connect/news-stories/school-news/" },
        ],
      },
      { label: "Social Media", href: "/connect/social-media/" },
      { label: "Contact", href: "/connect/contact/" },
    ],
  },
] as const satisfies readonly NavigationItem[];

export const utilityNavigation = [
  { label: "Search", href: "/search-results/" },
  { label: "Admissions", href: "/join/admissions/" },
  { label: "Contact", href: "/connect/contact/" },
  { label: "Parent Portal", href: "/parentportal/" },
] as const satisfies readonly NavigationItem[];

export const headerActions = [
  { label: "Apply", href: "/join/admissions/" },
  { label: "Careers", href: "/join/careers/" },
  { label: "Portal", href: "/parentportal/" },
  { label: "Calendar", href: "/calendar/" },
] as const satisfies readonly HeaderAction[];

export const footerLinkGroups = [
  {
    label: "Visit",
    links: [
      { label: "Admissions", href: "/join/admissions/" },
      { label: "Tuition", href: "/join/admissions/tuition/" },
      { label: "Contact", href: "/connect/contact/" },
    ],
  },
  {
    label: "Information",
    links: [
      { label: "Mission, Vision & Values", href: "/explore/our-values/" },
      { label: "School News", href: "/connect/news-stories/" },
      { label: "Parent Portal", href: "/parentportal/" },
    ],
  },
] as const satisfies readonly FooterLinkGroup[];

/** Only IB programme authorization is independently verified for MHIS. */
export const accreditationNames = ["IB"] as const;

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/MHISCHOOL/" },
  { label: "Instagram", href: "https://www.instagram.com/mhis.school/" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/manaret-heliopolis-international-school",
  },
] as const;
