import { getPublishedNewsStories } from "@/lib/news";

export type PublicSearchEntry = {
  readonly title: string;
  readonly href: string;
  readonly summary: string;
  readonly keywords: readonly string[];
  readonly kind: "page" | "news" | "utility";
};

const publicPageEntries: readonly PublicSearchEntry[] = [
  { title: "Home", href: "/", summary: "Manaret Heliopolis International School in Nasr City, Cairo.", keywords: ["mhis", "home", "cairo", "nasr city", "school"], kind: "page" },
  { title: "Our School", href: "/explore/our-school/", summary: "An overview of MHIS and the school community.", keywords: ["our school", "about", "community"], kind: "page" },
  { title: "Mission, Vision & Values", href: "/explore/our-values/", summary: "The vision, mission, and values that guide MHIS.", keywords: ["mission", "vision", "values", "our values"], kind: "page" },
  { title: "History", href: "/explore/history/", summary: "A look at the school story and background.", keywords: ["history"], kind: "page" },
  { title: "Leadership", href: "/explore/leadership/", summary: "Leadership and section principals at MHIS.", keywords: ["leadership", "principal", "head of school"], kind: "page" },
  { title: "Governance", href: "/explore/governance/", summary: "Governance information and board materials.", keywords: ["board", "governance"], kind: "page" },
  { title: "Safeguarding", href: "/explore/safeguarding/", summary: "Child protection and safeguarding information.", keywords: ["safeguarding", "child protection"], kind: "page" },
  { title: "Join", href: "/join/", summary: "Admissions and careers at MHIS.", keywords: ["join", "apply"], kind: "page" },
  { title: "Admissions", href: "/join/admissions/", summary: "Admissions process, documents, and application steps.", keywords: ["admissions", "apply", "enrollment"], kind: "page" },
  { title: "Tuition", href: "/join/admissions/tuition/", summary: "Tuition and age guidance for MHIS.", keywords: ["tuition", "fees", "age"], kind: "page" },
  { title: "Careers", href: "/join/careers/", summary: "Employment and recruitment information.", keywords: ["careers", "jobs", "employment"], kind: "page" },
  { title: "Learn", href: "/learn/", summary: "Academic sections and learning pathways.", keywords: ["learn", "academics"], kind: "page" },
  { title: "Elementary School", href: "/learn/elementary/", summary: "The Primary Years Programme in Elementary School.", keywords: ["elementary", "pyp", "primary years programme"], kind: "page" },
  { title: "Middle School", href: "/learn/middle-school/", summary: "Middle Years Programme learning at MHIS.", keywords: ["middle school", "myp"], kind: "page" },
  { title: "High School", href: "/learn/high-school/", summary: "High School learning and university guidance.", keywords: ["high school", "dp", "university"], kind: "page" },
  { title: "IB World School", href: "/learn/ib/", summary: "International Baccalaureate programmes at MHIS.", keywords: ["ib", "pyp", "myp", "dp"], kind: "page" },
  { title: "Student Support Services", href: "/learn/student-support/", summary: "Inclusive support for learners across the school.", keywords: ["student support", "support", "inclusion"], kind: "page" },
  { title: "Service Learning", href: "/learn/service-learning/", summary: "Learning connected with action and service.", keywords: ["service", "service learning"], kind: "page" },
  { title: "Scholarship", href: "/learn/scholarship/", summary: "Scholarship information and guidance.", keywords: ["scholarship"], kind: "page" },
  { title: "Experience", href: "/experience/", summary: "Campus life, activities, and community experiences.", keywords: ["experience", "life"], kind: "page" },
  { title: "Activities", href: "/experience/activities/", summary: "Clubs, arts, athletics, and service opportunities.", keywords: ["activities", "clubs", "sports", "arts"], kind: "page" },
  { title: "Our Campus", href: "/experience/our-campus/", summary: "A look at the MHIS campus and learning spaces.", keywords: ["campus", "tour"], kind: "page" },
  { title: "Parent Community", href: "/experience/parent-community/", summary: "Family partnership and community engagement.", keywords: ["parent community", "families"], kind: "page" },
  { title: "Host Country", href: "/experience/host-country/", summary: "Egypt and Cairo in school life and learning.", keywords: ["egypt", "cairo", "host country"], kind: "page" },
  { title: "Trips & Travel", href: "/experience/trips/", summary: "School trips and learning beyond the classroom.", keywords: ["trips", "travel"], kind: "page" },
  { title: "Connect", href: "/connect/", summary: "News, social media, alumni, and contact information.", keywords: ["connect", "news"], kind: "page" },
  { title: "Alumni", href: "/connect/alumni/", summary: "Former students staying connected with MHIS.", keywords: ["alumni"], kind: "page" },
  { title: "School News", href: "/connect/news-stories/", summary: "School news and stories from MHIS.", keywords: ["news", "stories"], kind: "page" },
  { title: "Social Media", href: "/connect/social-media/", summary: "Official MHIS Facebook and LinkedIn links.", keywords: ["social media", "facebook", "linkedin"], kind: "page" },
  { title: "Contact", href: "/connect/contact/", summary: "Contact details, office hours, and directions.", keywords: ["contact", "phone", "email"], kind: "page" },
  { title: "Parent Portal", href: "/parentportal/", summary: "Resources and links for MHIS families.", keywords: ["portal", "parent portal"], kind: "page" },
  { title: "Calendar", href: "/calendar/", summary: "MHIS community calendar with November 2026 school events, athletics, exams, holidays and parent sessions, plus the 2026-2027 community calendar PDF.", keywords: ["calendar", "dates", "events", "holidays", "exam", "schedule"], kind: "utility" },
  { title: "Search", href: "/search-results/", summary: "Search the public MHIS website.", keywords: ["search"], kind: "utility" },
];

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function uniqueByHref(entries: readonly PublicSearchEntry[]) {
  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (seen.has(entry.href)) return false;
    seen.add(entry.href);
    return true;
  });
}

export async function getPublicSearchEntries(): Promise<readonly PublicSearchEntry[]> {
  const newsEntries = (await getPublishedNewsStories()).map((story) => ({
    title: story.title,
    href: `/connect/news-stories/${story.slug.split("/").filter(Boolean).at(-1) ?? story.slug}/`,
    summary: story.excerpt,
    keywords: [story.category, story.author, story.title],
    kind: "news" as const,
  }));

  return uniqueByHref([...publicPageEntries, ...newsEntries]);
}

export async function searchPublicSite(query: string) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [] as const;

  const terms = normalizedQuery.split(/\s+/).filter(Boolean);
  const entries = await getPublicSearchEntries();

  return entries
    .map((entry) => {
      const haystack = normalize([entry.title, entry.summary, ...entry.keywords].join(" "));
      let score = 0;

      for (const term of terms) {
        if (entry.title.toLowerCase().includes(term)) score += 8;
        if (haystack.includes(term)) score += 3;
      }

      if (score === 0) return null;

      return { ...entry, score };
    })
    .filter((item): item is PublicSearchEntry & { readonly score: number } => item !== null)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}
