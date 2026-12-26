export type CmsRoute = {
  id: string;
  path: string;
  label: string;
  group: "Main" | "Explore" | "Join" | "Learn" | "Experience" | "Connect" | "Other";
};

export const cmsRoutes: CmsRoute[] = [
  { id: "home", path: "/", label: "Home", group: "Main" },
  { id: "explore", path: "/explore/", label: "Explore", group: "Explore" },
  { id: "our-school", path: "/explore/our-school/", label: "Our School", group: "Explore" },
  { id: "our-values", path: "/explore/our-values/", label: "Mission, Vision & Values", group: "Explore" },
  { id: "history", path: "/explore/history/", label: "History", group: "Explore" },
  { id: "leadership", path: "/explore/leadership/", label: "Leadership", group: "Explore" },
  { id: "governance", path: "/explore/governance/", label: "Governance", group: "Explore" },
  { id: "safeguarding", path: "/explore/safeguarding/", label: "Safeguarding", group: "Explore" },
  { id: "join", path: "/join/", label: "Join", group: "Join" },
  { id: "admissions", path: "/join/admissions/", label: "Admissions", group: "Join" },
  { id: "tuition", path: "/join/admissions/tuition/", label: "Tuition", group: "Join" },
  { id: "careers", path: "/join/careers/", label: "Careers", group: "Join" },
  { id: "learn", path: "/learn/", label: "Learn", group: "Learn" },
  { id: "elementary", path: "/learn/elementary/", label: "Elementary School", group: "Learn" },
  { id: "middle-school", path: "/learn/middle-school/", label: "Middle School", group: "Learn" },
  { id: "high-school", path: "/learn/high-school/", label: "High School", group: "Learn" },
  { id: "university-representative", path: "/learn/high-school/university-representative/", label: "University Representative", group: "Learn" },
  { id: "ib", path: "/learn/ib/", label: "IB Programmes", group: "Learn" },
  { id: "scholarship", path: "/learn/scholarship/", label: "Scholarship", group: "Learn" },
  { id: "service-learning", path: "/learn/service-learning/", label: "Service Learning", group: "Learn" },
  { id: "student-support", path: "/learn/student-support/", label: "Student Support", group: "Learn" },
  { id: "experience", path: "/experience/", label: "Experience", group: "Experience" },
  { id: "activities", path: "/experience/activities/", label: "Activities", group: "Experience" },
  { id: "host-country", path: "/experience/host-country/", label: "Host Country", group: "Experience" },
  { id: "our-campus", path: "/experience/our-campus/", label: "Our Campus", group: "Experience" },
  { id: "parent-community", path: "/experience/parent-community/", label: "Parent Community", group: "Experience" },
  { id: "trips", path: "/experience/trips/", label: "Trips", group: "Experience" },
  { id: "connect", path: "/connect/", label: "Connect", group: "Connect" },
  { id: "alumni", path: "/connect/alumni/", label: "Alumni", group: "Connect" },
  { id: "contact", path: "/connect/contact/", label: "Contact", group: "Connect" },
  { id: "news-stories", path: "/connect/news-stories/", label: "News Stories", group: "Connect" },
  { id: "school-news", path: "/connect/news-stories/school-news/", label: "School News", group: "Connect" },
  { id: "social-media", path: "/connect/social-media/", label: "Social Media", group: "Connect" },
  { id: "new-family", path: "/newfamilyexperience/", label: "New Family Experience", group: "Other" },
  { id: "parent-portal", path: "/parentportal/", label: "Parent Portal", group: "Other" },
  { id: "search", path: "/search-results/", label: "Search Results", group: "Other" },
];

export const cmsRouteGroups = ["Main", "Explore", "Join", "Learn", "Experience", "Connect", "Other"] as const;
