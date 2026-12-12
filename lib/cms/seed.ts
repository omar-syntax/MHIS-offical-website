import type {
  ActivityEntry,
  Album,
  CmsData,
  CmsDocument,
  CmsEvent,
  CmsPage,
  CmsUser,
  Job,
  MediaAsset,
  NewsPost,
  PageSection,
  PageVersion,
  StaffMember,
  WebsiteSettings,
} from "@/lib/cms/types";
import { createSection } from "@/lib/cms/sections";
import { mediaUrl } from "@/lib/media";

let counter = 0;
const id = (prefix: string) => `${prefix}_seed_${++counter}`;

function section(type: Parameters<typeof createSection>[0], patch: Partial<PageSection>): PageSection {
  return { ...createSection(type), ...patch, id: id(type) };
}

function version(note: string, savedAt: string, page: Pick<CmsPage, "title" | "sections" | "seo">): PageVersion {
  return {
    id: id("ver"),
    savedAt,
    savedBy: "Amira Haddad",
    note,
    title: page.title,
    sections: page.sections,
    seo: page.seo,
  };
}

const seo = (title: string, description: string, canonical: string, ogImage: string) => ({
  metaTitle: title,
  metaDescription: description,
  ogImage,
  canonical,
  noIndex: false,
});

const homeSections: PageSection[] = [
  section("hero", {
    variant: "full-screen",
    title: "Manaret Heliopolis International School",
    subtitle:
      "An IB World School in Nasr City, Cairo, nurturing the talents, character and intellect of every learner.",
    body: "<p>Founded in 2016. An inclusive international community serving ages 3 to Grade 12.</p>",
    image: mediaUrl("/images/student-school-event-smile.jpg"),
    ctaLabel: "Begin your application",
    ctaHref: "/join/admissions/",
  }),
  section("stats", {
    variant: "accent",
    title: "MHIS at a glance",
    items: [
      { id: id("item"), value: "2016", title: "Founded in Cairo" },
      { id: id("item"), value: "3", title: "IB programmes" },
      { id: id("item"), value: "3–18", title: "Ages served" },
    ],
  }),
  section("features", {
    variant: "3-col",
    title: "The MHIS difference",
    items: [
      {
        id: id("item"),
        title: "An IB continuum",
        description:
          "One coherent learning journey from the early years through the Diploma Programme.",
      },
      {
        id: id("item"),
        title: "A global community",
        description:
          "An inclusive Cairo school representing a diverse international community.",
      },
      {
        id: id("item"),
        title: "Learning beyond the room",
        description:
          "Service, athletics, trips, and the arts sit inside the academic week, not beside it.",
      },
    ],
  }),
  section("latest-news", {
    variant: "3-col",
    title: "Latest from MHIS",
  }),
  section("cta", {
    variant: "dark",
    title: "Ready to see MHIS for yourself?",
    subtitle: "Book a campus visit and meet the people who will teach your child.",
    ctaLabel: "Book a visit",
    ctaHref: "/connect/contact/",
  }),
];

const ourSchoolSections: PageSection[] = [
  section("hero", {
    variant: "centered",
    title: "Our School",
    subtitle: "A private IB World School in Nasr City, Cairo, serving families with children from age 3 to Grade 12.",
    image: mediaUrl("/images/elementary-student-inflatable-play.jpg"),
  }),
  section("rich-text", {
    variant: "narrow",
    title: "A school built around the learner",
    body:
      "<p>Manaret Heliopolis International School opened in 2016 and is an IB World School known for its inclusive community representing a diverse international community.</p><p>Our mission is to nurture the talents, character and intellect of all learners, challenging them to be a positive influence and empowering them to excel in their world.</p>",
  }),
  section("image-text", {
    variant: "image-left",
    title: "One campus, one community",
    body:
      "<p>Learning at MHIS happens in classrooms, on the field, in the studio, and in the wider city. Explore the campus and meet the people who make the school what it is.</p>",
    image: mediaUrl("/images/elementary-ball-pit-play.jpg"),
    ctaLabel: "Explore the campus",
    ctaHref: "/experience/our-campus/",
  }),
  section("cta", {
    variant: "accent",
    title: "Come and see the school",
    subtitle: "Visits are the best way to understand the rhythm of an MHIS day.",
    ctaLabel: "Arrange a visit",
    ctaHref: "/connect/contact/",
  }),
];

const missionSections: PageSection[] = [
  section("hero", {
    variant: "centered",
    title: "Mission, Vision & Values",
    subtitle: "The commitments that shape every decision at MHIS.",
    image: mediaUrl("/images/student-ice-cream-event.jpg"),
  }),
  section("rich-text", {
    variant: "wide",
    title: "Our Mission",
    body:
      "<p>We nurture the talents, character and intellect of all learners, challenging them to be a positive influence and empowering them to excel in their world.</p><h2>Our Vision</h2><p>To be our best with Africa and our world.</p>",
  }),
  section("accordion", {
    variant: "default",
    title: "Strategic Plan 2026–2029",
    body:
      "<p>This strategic statement explains how we want to deepen our commitment to the MHIS mission and vision across four priorities.</p>",
    items: [
      {
        id: id("item"),
        title: "Priority 1 — Achieving highly effective and progressive learning",
        body:
          "<p>We want our students to have modern, innovative, research-based learning experiences. This will allow them to harness their full potential in an ever-changing educational world.</p><p>We want to realize this by making MHIS a full IB continuum school that uses a highly effective and progressive learning approach.</p>",
      },
      {
        id: id("item"),
        title: "Priority 2 — Strengthening global citizenship",
        body:
          "<p>We want our students to be their best with Egypt, Africa, and the world by deepening their connections with other cultures.</p><p>We will also strengthen environmental care, sustainability, and relationships with the wider community.</p>",
      },
      {
        id: id("item"),
        title: "Priority 3 — Enhancing well-being, inclusion, and belonging",
        body:
          "<p>We want to elevate social and emotional learning so every student can be physically, mentally, and emotionally well.</p><p>Diversity, equity, inclusion, justice, and belonging sit at the heart of the MHIS culture.</p>",
      },
      {
        id: id("item"),
        title: "Priority 4 — Embracing innovation",
        body:
          "<p>We want our educational experience to spark experimentation and fearless risk-taking. We want to invest in new ideas and technological advances, then turn good ideas into practice through continuous learning.</p>",
      },
    ],
  }),
  section("gallery", {
    variant: "grid",
    title: "The MHIS way",
    items: [
      { id: id("item"), title: "Learning together", image: mediaUrl("/images/student-ice-cream-event.jpg"), description: "Students learning together" },
      { id: id("item"), title: "School life at MHIS", image: mediaUrl("/images/elementary-students-play-area.jpg"), description: "School life at MHIS" },
      { id: id("item"), title: "Sharing an activity", image: mediaUrl("/images/elementary-student-inflatable-play.jpg"), description: "Sharing an activity" },
    ],
  }),
];

const admissionsSections: PageSection[] = [
  section("hero", {
    variant: "split",
    title: "Admissions",
    subtitle: "A clear, personal process from your first question to your child's first day.",
    image: mediaUrl("/images/elementary-student-play-area-2.jpg"),
    ctaLabel: "Start an application",
    ctaHref: "/connect/contact/",
  }),
  section("rich-text", {
    variant: "narrow",
    title: "How to join MHIS",
    body:
      "<p>MHIS welcomes families who are looking for an international education grounded in the IB. The admissions team will guide you through each step and help you understand the right entry point for your child.</p>",
  }),
  section("accordion", {
    variant: "default",
    title: "The application journey",
    items: [
      {
        id: id("item"),
        title: "1. Enquire",
        body: "<p>Send an enquiry or book a visit. The admissions team will answer questions about programmes, places, and timing.</p>",
      },
      {
        id: id("item"),
        title: "2. Visit the school",
        body: "<p>Tour the campus, meet a programme leader, and see a normal school day in progress.</p>",
      },
      {
        id: id("item"),
        title: "3. Submit the application",
        body: "<p>Complete the application form and provide the school reports and records listed in the admissions guide.</p>",
      },
      {
        id: id("item"),
        title: "4. Assessment and placement",
        body: "<p>The school will confirm the assessment steps and the most appropriate grade placement for your child.</p>",
      },
    ],
  }),
  section("documents", {
    variant: "default",
    title: "Documents to prepare",
    items: [
      { id: id("item"), title: "Admissions Guide", description: "PDF · The full process in one document" },
      { id: id("item"), title: "Required Records Checklist", description: "PDF · What to bring to your visit" },
      { id: id("item"), title: "Tuition Schedule 2026–27", description: "PDF · Fees by grade" },
    ],
  }),
  section("cta", {
    variant: "dark",
    title: "Talk to Admissions",
    subtitle: "One conversation is often enough to know whether MHIS is the right fit.",
    ctaLabel: "Contact the team",
    ctaHref: "/connect/contact/",
  }),
];

const elementarySections: PageSection[] = [
  section("hero", {
    variant: "full-screen",
    title: "Elementary School",
    subtitle: "Curiosity, confidence, and the first years of the IB learner journey.",
    image: mediaUrl("/images/elementary-student-play-area.jpg"),
  }),
  section("rich-text", {
    variant: "wide",
    title: "A strong beginning",
    body:
      "<p>The Elementary School at MHIS builds the foundations of lifelong learning. Children learn through inquiry, play, language, and relationships, with teachers who know each child as an individual.</p>",
  }),
  section("tabs", {
    variant: "horizontal",
    title: "Inside the elementary day",
    items: [
      {
        id: id("item"),
        title: "Learning",
        body: "<p>Units of inquiry connect subjects around real questions, giving children a reason to read, write, investigate, and explain.</p>",
      },
      {
        id: id("item"),
        title: "Well-being",
        body: "<p>Social and emotional learning is part of the timetable, supported by teachers and the student support team.</p>",
      },
      {
        id: id("item"),
        title: "Beyond the classroom",
        body: "<p>Music, art, physical education, languages, and service experiences broaden the school day.</p>",
      },
    ],
  }),
  section("gallery", {
    variant: "grid",
    title: "Elementary moments",
    items: [
      { id: id("item"), title: "Learning together", image: mediaUrl("/images/school-community-event.jpg"), description: "Learning together" },
      { id: id("item"), title: "Classroom inquiry", image: mediaUrl("/images/elementary-friends-play-area.jpg"), description: "Classroom inquiry" },
      { id: id("item"), title: "School life", image: mediaUrl("/images/early-years-group-activity.jpg"), description: "School life" },
    ],
  }),
  section("cta", {
    variant: "accent",
    title: "Visit the Elementary School",
    subtitle: "See the classrooms, meet the team, and ask the questions that matter to your family.",
    ctaLabel: "Book a visit",
    ctaHref: "/connect/contact/",
  }),
];

const highSchoolSections: PageSection[] = [
  section("hero", {
    variant: "full-screen",
    title: "High School",
    subtitle: "Rigour with purpose, and a pathway to the university and future each student chooses.",
    image: mediaUrl("/images/elementary-student-play-area-2.jpg"),
  }),
  section("rich-text", {
    variant: "wide",
    title: "The final years of the MHIS journey",
    body:
      "<p>High School students take increasing ownership of their learning through the IB Diploma Programme and a broad school life. Advisory, university guidance, and student leadership help them leave MHIS ready for what comes next.</p>",
  }),
  section("stats", {
    variant: "light",
    title: "High School by the numbers",
    items: [
      { id: id("item"), value: "IB", title: "Diploma Programme" },
      { id: id("item"), value: "1:1", title: "University guidance" },
      { id: id("item"), value: "3", title: "IB programmes on one campus" },
    ],
  }),
  section("features", {
    variant: "3-col",
    title: "What students build here",
    items: [
      {
        id: id("item"),
        title: "Academic depth",
        description: "Subject choices that keep doors open while letting students follow their strengths.",
      },
      {
        id: id("item"),
        title: "Leadership",
        description: "Student voice, service, and activities that ask students to lead, not just attend.",
      },
      {
        id: id("item"),
        title: "Next-step guidance",
        description: "University representatives, counselling, and a structured application process.",
      },
    ],
  }),
  section("latest-news", {
    variant: "2-col-featured",
    title: "High School news and happenings",
  }),
  section("cta", {
    variant: "dark",
    title: "Meet the High School team",
    subtitle: "Ask about the Diploma Programme, university guidance, and the transition into Grade 9.",
    ctaLabel: "Contact Admissions",
    ctaHref: "/join/admissions/",
  }),
];

const careersSections: PageSection[] = [
  section("hero", {
    variant: "centered",
    title: "Careers at MHIS",
    subtitle: "Join a faculty that is committed to student-centred learning and international education.",
    image: mediaUrl("/images/early-years-group-activity.jpg"),
  }),
  section("rich-text", {
    variant: "narrow",
    title: "Why teach at MHIS",
    body:
      "<p>MHIS welcomes inquiries from qualified, passionate educators and staff who are committed to student-centred learning and international education. Current vacancies and application instructions are shared below.</p>",
  }),
  section("open-positions", {
    variant: "card-list",
    title: "Current vacancies",
  }),
  section("cta", {
    variant: "dark",
    title: "Didn't see the right role?",
    subtitle: "Send your CV and tell us what you would bring to the MHIS community.",
    ctaLabel: "Send your CV",
    ctaHref: "mailto:info@mhischool.net",
  }),
];

const newsLandingSections: PageSection[] = [
  section("hero", {
    variant: "centered",
    title: "School News",
    subtitle: "Stories, achievements, and moments from across the MHIS community.",
    image: mediaUrl("/images/students-community-heart-activity.jpg"),
  }),
  section("latest-news", {
    variant: "3-col",
    title: "Latest stories",
  }),
];

const contactSections: PageSection[] = [
  section("hero", {
    variant: "centered",
    title: "Contact MHIS",
    subtitle: "Questions about admissions, the curriculum, or visiting the campus? Start here.",
    image: mediaUrl("/images/elementary-block-building.jpg"),
  }),
  section("rich-text", {
    variant: "narrow",
    title: "Find us in Nasr City",
    body:
      "<p>Hazem Salah Street, Extension of Mostafa El Nahas Street, Nasr City, Cairo, Egypt 11351.</p><p><strong>Email:</strong> info@mhischool.net<br /><strong>Phone:</strong> +251 11-318-5286 · +251 932-196-227</p><p><strong>Office hours:</strong> Sunday–Wednesday, 7:45 AM–2:30 PM · Thursday, 7:45 AM–12:30 PM</p>",
  }),
  section("cta", {
    variant: "light",
    title: "Book a campus visit",
    subtitle: "Tell us a little about your child and the grade you are considering.",
    ctaLabel: "Request a visit",
    ctaHref: "mailto:info@mhischool.net",
  }),
];

function page(
  input: Omit<CmsPage, "id" | "seo" | "versions" | "createdAt" | "updatedAt" | "updatedBy"> & {
    seo: CmsPage["seo"];
    updatedAt: string;
    updatedBy?: string;
    publishedAt?: string;
    versions?: PageVersion[];
  },
): CmsPage {
  return {
    ...input,
    id: id("page"),
    createdAt: "2026-08-18T09:00:00.000Z",
    updatedAt: input.updatedAt,
    updatedBy: input.updatedBy ?? "Amira Haddad",
    versions: input.versions ?? [],
  };
}

const homePage = page({
  title: "Home",
  slug: "/",
  template: "landing",
  status: "published",
  summary: "The official home of Manaret Heliopolis International School.",
  sections: homeSections,
  seo: seo(
    "Manaret Heliopolis International School",
    "An IB World School in Nasr City, Cairo, serving families with children from age 3 to Grade 12.",
    "/",
    mediaUrl("/images/student-school-event-smile.jpg"),
  ),
  updatedAt: "2026-12-06T14:20:00.000Z",
  publishedAt: "2026-12-06T14:20:00.000Z",
});

const ourSchoolPage = page({
  title: "Our School",
  slug: "/explore/our-school/",
  template: "standard",
  status: "published",
  summary: "General school profile and an introduction to the MHIS community.",
  sections: ourSchoolSections,
  seo: seo(
    "Our School | Manaret Heliopolis International School",
    "Discover MHIS, a private IB World School in Nasr City, Cairo, serving ages 3 to Grade 12.",
    "/explore/our-school/",
    mediaUrl("/images/elementary-student-inflatable-play.jpg"),
  ),
  updatedAt: "2026-11-28T11:40:00.000Z",
  publishedAt: "2026-11-28T11:40:00.000Z",
});

const missionPage = page({
  title: "Mission, Vision & Values",
  slug: "/explore/ics-way/",
  template: "standard",
  status: "published",
  summary: "Mission, vision, and the four priorities of the MHIS strategic plan.",
  sections: missionSections,
  seo: seo(
    "Mission, Vision & Values | MHIS",
    "The mission, vision, and strategic priorities that shape learning at Manaret Heliopolis International School.",
    "/explore/ics-way/",
    mediaUrl("/images/student-ice-cream-event.jpg"),
  ),
  updatedAt: "2026-11-22T08:15:00.000Z",
  publishedAt: "2026-11-22T08:15:00.000Z",
});

const admissionsPage = page({
  title: "Admissions",
  slug: "/join/admissions/",
  template: "standard",
  status: "draft",
  summary: "How to apply to MHIS, from first enquiry to the first day of school.",
  sections: admissionsSections,
  seo: seo(
    "Admissions | MHIS",
    "Join Manaret Heliopolis International School. A clear, personal admissions process for families in Cairo and beyond.",
    "/join/admissions/",
    mediaUrl("/images/elementary-student-play-area-2.jpg"),
  ),
  updatedAt: "2026-12-07T07:45:00.000Z",
  updatedBy: "Mariam Adel",
});

const elementaryPage = page({
  title: "Elementary School",
  slug: "/learn/elementary/",
  template: "programme",
  status: "published",
  summary: "The Elementary School programme, from the early years through Grade 5.",
  sections: elementarySections,
  seo: seo(
    "Elementary School | MHIS",
    "Curiosity, confidence, and the first years of the IB learner journey at MHIS in Cairo.",
    "/learn/elementary/",
    mediaUrl("/images/elementary-student-play-area.jpg"),
  ),
  updatedAt: "2026-11-19T13:05:00.000Z",
  publishedAt: "2026-11-19T13:05:00.000Z",
});

const highSchoolPage = page({
  title: "High School",
  slug: "/learn/high-school/",
  template: "programme",
  status: "draft",
  summary: "The High School programme and the path to the IB Diploma and university.",
  sections: highSchoolSections,
  seo: seo(
    "High School | MHIS",
    "Rigour with purpose: the High School programme at Manaret Heliopolis International School.",
    "/learn/high-school/",
    mediaUrl("/images/elementary-student-play-area-2.jpg"),
  ),
  updatedAt: "2026-12-07T09:30:00.000Z",
  updatedBy: "Mariam Adel",
});

const careersPage = page({
  title: "Careers",
  slug: "/join/careers/",
  template: "standard",
  status: "published",
  summary: "Current vacancies and information for prospective MHIS faculty and staff.",
  sections: careersSections,
  seo: seo(
    "Careers | MHIS",
    "Join the faculty and staff of Manaret Heliopolis International School in Nasr City, Cairo.",
    "/join/careers/",
    mediaUrl("/images/early-years-group-activity.jpg"),
  ),
  updatedAt: "2026-12-02T10:10:00.000Z",
  publishedAt: "2026-12-02T10:10:00.000Z",
});

const newsLandingPage = page({
  title: "School News",
  slug: "/connect/news-stories/",
  template: "landing",
  status: "published",
  summary: "The news listing for all MHIS stories and announcements.",
  sections: newsLandingSections,
  seo: seo(
    "School News | MHIS",
    "Stories, achievements, and moments from across the Manaret Heliopolis International School community.",
    "/connect/news-stories/",
    mediaUrl("/images/students-community-heart-activity.jpg"),
  ),
  updatedAt: "2026-12-04T15:00:00.000Z",
  publishedAt: "2026-12-04T15:00:00.000Z",
});

const contactPage = page({
  title: "Contact",
  slug: "/connect/contact/",
  template: "standard",
  status: "published",
  summary: "Contact details, location, office hours, and campus visit requests.",
  sections: contactSections,
  seo: seo(
    "Contact | MHIS",
    "Contact Manaret Heliopolis International School in Nasr City, Cairo, and book a campus visit.",
    "/connect/contact/",
    mediaUrl("/images/elementary-block-building.jpg"),
  ),
  updatedAt: "2026-11-30T09:20:00.000Z",
  publishedAt: "2026-11-30T09:20:00.000Z",
});

const pages: CmsPage[] = [
  {
    ...homePage,
    versions: [
      version("Published — Term 1 homepage update", "2026-12-06T14:20:00.000Z", homePage),
      version("Published — Admissions CTA refresh", "2026-11-14T10:05:00.000Z", homePage),
    ],
  },
  {
    ...missionPage,
    versions: [version("Published — Strategic plan added", "2026-11-22T08:15:00.000Z", missionPage)],
  },
  {
    ...elementaryPage,
    versions: [version("Published — Elementary gallery update", "2026-11-19T13:05:00.000Z", elementaryPage)],
  },
  ourSchoolPage,
  admissionsPage,
  highSchoolPage,
  careersPage,
  newsLandingPage,
  contactPage,
];

const news: NewsPost[] = [
  {
    id: id("news"),
    title: "Why Belonging Matters: High School Edition",
    slug: "/connect/news-stories/why-belonging-matters/",
    category: "High School",
    date: "2026-10-29",
    author: "Chris Clark",
    excerpt:
      "How advisory, student voice, and a deliberate focus on belonging shape the High School experience.",
    body:
      "<p>Belonging is not a soft extra at MHIS. It is the condition that makes hard learning possible.</p><p>In the High School, advisory groups, student leadership, and house activities create repeated opportunities for students to be known and to contribute.</p><p>This term, students reflected on the moments when they felt most connected and named the small actions that make a community feel open to everyone.</p>",
    cover: mediaUrl("/images/elementary-student-play-area-2.jpg"),
    gallery: [mediaUrl("/images/elementary-student-play-area-2.jpg"), mediaUrl("/images/elementary-student-play-area-3.jpg")],
    status: "published",
    updatedAt: "2026-10-29T12:00:00.000Z",
  },
  {
    id: id("news"),
    title: "Watch ISSEA Live! MHIS Learners Volleyball, Track and Arts in Action!",
    slug: "/connect/news-stories/issea-live/",
    category: "Athletics",
    date: "2026-10-29",
    author: "Chris Clark",
    excerpt:
      "Follow MHIS learners as they represent the school at ISSEA volleyball, track, and arts events.",
    body:
      "<p>MHIS learners are competing and performing at ISSEA this week. Follow the live streams and results as the teams represent the school across volleyball, track, and the arts.</p>",
    cover: mediaUrl("/images/elementary-students-play-area.jpg"),
    gallery: [mediaUrl("/images/elementary-students-play-area.jpg"), mediaUrl("/images/early-years-group-activity.jpg")],
    status: "published",
    updatedAt: "2026-10-29T10:30:00.000Z",
  },
  {
    id: id("news"),
    title: "Celebrating Languages and Diversity at MHIS",
    slug: "/connect/news-stories/languages-diversity/",
    category: "School Life",
    date: "2026-09-24",
    author: "Mariam Adel",
    excerpt:
      "A week of language, food, music, and stories from the many cultures that make up the MHIS community.",
    body:
      "<p>Languages and Diversity Week brought the MHIS community together around the cultures represented in our classrooms.</p><p>Students shared languages, food, music, and family stories, and younger learners interviewed older students about the places they call home.</p>",
    cover: mediaUrl("/images/students-community-heart-activity.jpg"),
    gallery: [mediaUrl("/images/students-community-heart-activity.jpg"), mediaUrl("/images/student-ice-cream-event.jpg"), mediaUrl("/images/elementary-student-inflatable-play.jpg")],
    status: "published",
    updatedAt: "2026-09-24T16:00:00.000Z",
  },
  {
    id: id("news"),
    title: "University Representatives Visit the Class of 2027",
    slug: "/connect/news-stories/university-representatives-2027/",
    category: "University Guidance",
    date: "2026-11-12",
    author: "Chris Clark",
    excerpt:
      "Students met representatives from universities across Europe and North America during the autumn visit programme.",
    body:
      "<p>The university guidance programme welcomed representatives to campus for a series of small-group sessions with the Class of 2027.</p><p>Students asked about course structure, admissions expectations, and life on campus, and left with a clearer sense of the choices ahead.</p>",
    cover: mediaUrl("/images/elementary-student-play-area-3.jpg"),
    gallery: [mediaUrl("/images/elementary-student-play-area-3.jpg")],
    status: "published",
    updatedAt: "2026-11-12T15:20:00.000Z",
  },
  {
    id: id("news"),
    title: "Grade 5 Exhibition: Small Actions, Real Change",
    slug: "/connect/news-stories/grade-5-exhibition/",
    category: "Academics",
    date: "2026-11-18",
    author: "Mariam Adel",
    excerpt:
      "Grade 5 students presented their exhibition projects, turning inquiry into action for their community.",
    body:
      "<p>Grade 5 students shared the results of their exhibition inquiry this week, presenting research and action projects to families and the wider school community.</p><p>Projects ranged from waste reduction to reading partnerships, each chosen and led by students.</p>",
    cover: mediaUrl("/images/elementary-student-inflatable-play.jpg"),
    gallery: [mediaUrl("/images/elementary-student-inflatable-play.jpg"), mediaUrl("/images/school-community-event.jpg")],
    status: "draft",
    updatedAt: "2026-12-06T11:45:00.000Z",
  },
  {
    id: id("news"),
    title: "A Warm Welcome to the 2026–27 Academic Year",
    slug: "/connect/news-stories/welcome-2026-27/",
    category: "Community",
    date: "2026-09-01",
    author: "Amira Haddad",
    excerpt:
      "A message of welcome to new and returning families as the 2026–27 school year begins.",
    body:
      "<p>Welcome back to returning families and welcome to the many new families joining MHIS this year.</p><p>This year begins with a clear focus on belonging, learning, and the everyday moments that make a school feel like a community.</p>",
    cover: mediaUrl("/images/student-school-event-smile.jpg"),
    gallery: [mediaUrl("/images/student-school-event-smile.jpg"), mediaUrl("/images/elementary-ball-pit-play.jpg")],
    status: "published",
    updatedAt: "2026-09-01T08:00:00.000Z",
  },
];

const events: CmsEvent[] = [
  {
    id: id("event"),
    title: "Admissions Open Day",
    date: "2026-12-12",
    time: "09:00",
    location: "MHIS Campus, Nasr City",
    cover: mediaUrl("/images/student-school-event-smile.jpg"),
    description:
      "Meet the admissions team, tour the campus, and learn about the IB continuum at MHIS. Families are welcome to bring children.",
    documents: ["Admissions Guide"],
    status: "published",
    updatedAt: "2026-12-05T09:10:00.000Z",
  },
  {
    id: id("event"),
    title: "Winter Concert",
    date: "2026-12-17",
    time: "17:00",
    location: "MHIS Auditorium",
    cover: mediaUrl("/images/students-community-heart-activity.jpg"),
    description:
      "An evening of music from the MHIS ensembles and choirs, celebrating the work of students across the school.",
    documents: [],
    status: "published",
    updatedAt: "2026-12-04T14:00:00.000Z",
  },
  {
    id: id("event"),
    title: "Parent–Teacher Conferences",
    date: "2026-12-09",
    time: "07:45",
    location: "Elementary Building",
    cover: mediaUrl("/images/elementary-ball-pit-play.jpg"),
    description:
      "Scheduled conversations between parents and teachers about progress, well-being, and next steps for each child.",
    documents: ["Parent Conference Schedule"],
    status: "published",
    updatedAt: "2026-12-02T10:00:00.000Z",
  },
  {
    id: id("event"),
    title: "ISSEA Volleyball & Track",
    date: "2027-01-22",
    time: "08:00",
    location: "MHIS Sports Complex",
    cover: mediaUrl("/images/elementary-students-play-area.jpg"),
    description:
      "MHIS hosts visiting ISSEA schools for a weekend of volleyball and track. Volunteers and spectators welcome.",
    documents: [],
    status: "draft",
    updatedAt: "2026-12-06T16:20:00.000Z",
  },
  {
    id: id("event"),
    title: "Founders' Day Assembly",
    date: "2027-02-06",
    time: "10:00",
    location: "MHIS Auditorium",
    cover: mediaUrl("/images/student-ice-cream-event.jpg"),
    description:
      "A community assembly marking the school's founding and celebrating the year's student achievements.",
    documents: [],
    status: "archived",
    updatedAt: "2026-11-16T11:30:00.000Z",
  },
];

const albums: Album[] = [
  {
    id: id("album"),
    title: "Campus Life",
    date: "2026-11-20",
    cover: mediaUrl("/images/elementary-ball-pit-play.jpg"),
    photos: [
      { id: id("photo"), src: mediaUrl("/images/elementary-ball-pit-play.jpg"), alt: "MHIS campus", caption: "The main campus walkway" },
      { id: id("photo"), src: mediaUrl("/images/elementary-block-building.jpg"), alt: "MHIS campus building", caption: "Learning spaces" },
      { id: id("photo"), src: mediaUrl("/images/family-sports-bench.jpg"), alt: "MHIS campus", caption: "A view across the campus" },
      { id: id("photo"), src: mediaUrl("/images/student-school-event-smile.jpg"), alt: "MHIS campus", caption: "Outdoor space" },
      { id: id("photo"), src: mediaUrl("/images/student-school-event-green-shirt.jpg"), alt: "MHIS students", caption: "Between lessons" },
      { id: id("photo"), src: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "MHIS campus", caption: "The school day" },
    ],
    status: "published",
    updatedAt: "2026-11-20T13:00:00.000Z",
  },
  {
    id: id("album"),
    title: "ISSEA 2026",
    date: "2026-10-29",
    cover: mediaUrl("/images/elementary-students-play-area.jpg"),
    photos: [
      { id: id("photo"), src: mediaUrl("/images/elementary-students-play-area.jpg"), alt: "MHIS students at ISSEA", caption: "Team MHIS" },
      { id: id("photo"), src: mediaUrl("/images/early-years-group-activity.jpg"), alt: "Athletics at MHIS", caption: "On the field" },
      { id: id("photo"), src: mediaUrl("/images/field-day-student.png"), alt: "Field day", caption: "Field day" },
      { id: id("photo"), src: mediaUrl("/images/elementary-student-play-area-2.jpg"), alt: "MHIS students", caption: "Supporting the team" },
    ],
    status: "published",
    updatedAt: "2026-10-29T18:00:00.000Z",
  },
  {
    id: id("album"),
    title: "Languages & Diversity Week",
    date: "2026-09-24",
    cover: mediaUrl("/images/students-community-heart-activity.jpg"),
    photos: [
      { id: id("photo"), src: mediaUrl("/images/students-community-heart-activity.jpg"), alt: "Languages and diversity week", caption: "Celebrating languages" },
      { id: id("photo"), src: mediaUrl("/images/student-ice-cream-event.jpg"), alt: "Students learning together", caption: "Sharing stories" },
      { id: id("photo"), src: mediaUrl("/images/elementary-student-inflatable-play.jpg"), alt: "Students sharing an activity", caption: "Learning from each other" },
      { id: id("photo"), src: mediaUrl("/images/elementary-friends-play-area.jpg"), alt: "Classroom activity", caption: "In the classroom" },
    ],
    status: "published",
    updatedAt: "2026-09-24T15:30:00.000Z",
  },
  {
    id: id("album"),
    title: "Athletics & Activities",
    date: "2026-10-05",
    cover: mediaUrl("/images/early-years-group-activity.jpg"),
    photos: [
      { id: id("photo"), src: mediaUrl("/images/early-years-group-activity.jpg"), alt: "Athletics at MHIS", caption: "After-school athletics" },
      { id: id("photo"), src: mediaUrl("/images/elementary-student-play-area.jpg"), alt: "MHIS students", caption: "Activities" },
      { id: id("photo"), src: mediaUrl("/images/elementary-friends-event.jpg"), alt: "MHIS students", caption: "Teamwork" },
      { id: id("photo"), src: mediaUrl("/images/sports-bench-students.png"), alt: "Students on a sports bench", caption: "School sports" },
    ],
    status: "published",
    updatedAt: "2026-10-05T09:40:00.000Z",
  },
];

const staff: StaffMember[] = [
  {
    id: id("staff"),
    name: "MHIS Leadership",
    title: "Head of School",
    department: "Leadership",
    photo: mediaUrl("/images/students-sports-bench.png"),
    bio: "Leadership profile for MHIS.",
    email: "info@mhischool.net",
    status: "published",
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: id("staff"),
    name: "Heather Vlach",
    title: "Deputy Head of School",
    department: "Leadership",
    photo: mediaUrl("/images/school-community-event.jpg"),
    bio: "Deputy Head of School at MHIS.",
    email: "info@mhischool.net",
    status: "published",
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: id("staff"),
    name: "Yonas Berhe",
    title: "Deputy Head of School for Operations",
    department: "Leadership",
    photo: mediaUrl("/images/middle-school-students-group.jpg"),
    bio: "Deputy Head of School for Operations at MHIS.",
    email: "info@mhischool.net",
    status: "published",
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: id("staff"),
    name: "Dr. Christopher Cowherd",
    title: "Executive Director of Learning and Innovation",
    department: "Academics",
    photo: mediaUrl("/images/early-years-group-activity.jpg"),
    bio: "Executive Director of Learning and Innovation at MHIS.",
    email: "info@mhischool.net",
    status: "published",
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: id("staff"),
    name: "Colin Powell",
    title: "Elementary School Principal",
    department: "Elementary",
    photo: mediaUrl("/images/elementary-student-play-area.jpg"),
    bio: "Elementary School Principal at MHIS.",
    email: "info@mhischool.net",
    status: "published",
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: id("staff"),
    name: "Nicole Schmidt",
    title: "Middle School Principal",
    department: "Middle School",
    photo: mediaUrl("/images/student-ice-cream-event.jpg"),
    bio: "Middle School Principal at MHIS.",
    email: "info@mhischool.net",
    status: "published",
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: id("staff"),
    name: "Tina Santilli",
    title: "High School Principal",
    department: "High School",
    photo: mediaUrl("/images/elementary-student-inflatable-play.jpg"),
    bio: "High School Principal at MHIS.",
    email: "info@mhischool.net",
    status: "published",
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: id("staff"),
    name: "Jessica Fortin",
    title: "Director of Admissions",
    department: "Admissions",
    photo: mediaUrl("/images/elementary-student-play-area-2.jpg"),
    bio: "Director of Admissions at MHIS.",
    email: "info@mhischool.net",
    status: "published",
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: id("staff"),
    name: "Robert Wilson",
    title: "Student Support Services Director",
    department: "Student Support",
    photo: mediaUrl("/images/elementary-students-event.jpg"),
    bio: "Student Support Services Director at MHIS.",
    email: "info@mhischool.net",
    status: "published",
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: id("staff"),
    name: "Chris Clark",
    title: "Director of Communications & Marketing",
    department: "Communications",
    photo: mediaUrl("/images/elementary-student-play-area-3.jpg"),
    bio: "Director of Communications & Marketing at MHIS.",
    email: "info@mhischool.net",
    status: "draft",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
];

const jobs: Job[] = [
  {
    id: id("job"),
    title: "High School Mathematics Teacher",
    department: "High School",
    type: "Full-time",
    description:
      "Teach Mathematics across the High School, including IB Diploma Programme courses. Experience with inquiry-led learning and international curricula is an advantage.",
    deadline: "2027-01-15",
    status: "open",
    updatedAt: "2026-12-03T09:00:00.000Z",
  },
  {
    id: id("job"),
    title: "Elementary Homeroom Teacher",
    department: "Elementary",
    type: "Full-time",
    description:
      "Lead a homeroom in the Elementary School, building a caring, inquiry-rich classroom in the IB Primary Years Programme.",
    deadline: "2027-01-30",
    status: "open",
    updatedAt: "2026-12-03T09:00:00.000Z",
  },
  {
    id: id("job"),
    title: "IB Diploma Programme Coordinator",
    department: "Academics",
    type: "Full-time",
    description:
      "Coordinate the IB Diploma Programme, supporting teachers, students, and families through the two-year journey.",
    deadline: "2026-12-20",
    status: "open",
    updatedAt: "2026-11-27T14:00:00.000Z",
  },
  {
    id: id("job"),
    title: "Athletics Coach",
    department: "Athletics",
    type: "Part-time",
    description:
      "Coach school teams and support the athletics and activities programme across the school week.",
    deadline: "2027-01-10",
    status: "closed",
    updatedAt: "2026-11-12T11:00:00.000Z",
  },
];

const documents: CmsDocument[] = [
  {
    id: id("doc"),
    title: "MHIS School Profile 2026–27",
    category: "School",
    fileName: "mhis-school-profile-2026-27.pdf",
    fileType: "PDF",
    size: 1258291,
    url: "#",
    tags: ["profile", "admissions"],
    updatedAt: "2026-11-18T09:00:00.000Z",
  },
  {
    id: id("doc"),
    title: "Admissions Guide",
    category: "Admissions",
    fileName: "mhis-admissions-guide.pdf",
    fileType: "PDF",
    size: 860160,
    url: "#",
    tags: ["admissions"],
    updatedAt: "2026-11-18T09:00:00.000Z",
  },
  {
    id: id("doc"),
    title: "Tuition Schedule 2026–27",
    category: "Admissions",
    fileName: "mhis-tuition-2026-27.pdf",
    fileType: "PDF",
    size: 420864,
    url: "#",
    tags: ["admissions", "fees"],
    updatedAt: "2026-11-18T09:00:00.000Z",
  },
  {
    id: id("doc"),
    title: "Child Protection Policy",
    category: "Safeguarding",
    fileName: "mhis-child-protection-policy.pdf",
    fileType: "PDF",
    size: 986112,
    url: "#",
    tags: ["safeguarding", "policy"],
    updatedAt: "2026-10-04T12:00:00.000Z",
  },
  {
    id: id("doc"),
    title: "Parent Handbook",
    category: "Community",
    fileName: "mhis-parent-handbook.pdf",
    fileType: "PDF",
    size: 2146304,
    url: "#",
    tags: ["parents", "handbook"],
    updatedAt: "2026-09-08T08:30:00.000Z",
  },
];

const media: MediaAsset[] = [
  { id: id("media"), name: "campus-exterior.jpg", src: mediaUrl("/images/student-school-event-smile.jpg"), alt: "The MHIS campus", kind: "image", size: 2488320, dimensions: "2400 × 1600", tags: ["campus", "hero"], uploadedAt: "2026-11-20T10:00:00.000Z" },
  { id: id("media"), name: "elementary-classroom.jpg", src: mediaUrl("/images/student-ice-cream-event.jpg"), alt: "MHIS students learning together", kind: "image", size: 1843200, dimensions: "1800 × 1200", tags: ["elementary", "learning"], uploadedAt: "2026-11-20T10:00:00.000Z" },
  { id: id("media"), name: "high-school-students.jpg", src: mediaUrl("/images/elementary-student-play-area-2.jpg"), alt: "High School students at MHIS", kind: "image", size: 1622016, dimensions: "1800 × 1200", tags: ["high-school", "students"], uploadedAt: "2026-11-20T10:00:00.000Z" },
  { id: id("media"), name: "athletics-team.jpg", src: mediaUrl("/images/elementary-students-play-area.jpg"), alt: "MHIS athletics team", kind: "image", size: 1720320, dimensions: "1800 × 1200", tags: ["athletics", "issea"], uploadedAt: "2026-11-20T10:00:00.000Z" },
  { id: id("media"), name: "languages-diversity.jpg", src: mediaUrl("/images/students-community-heart-activity.jpg"), alt: "Celebrating languages and diversity", kind: "image", size: 1589248, dimensions: "1800 × 1200", tags: ["community", "news"], uploadedAt: "2026-11-20T10:00:00.000Z" },
  { id: id("media"), name: "campus-walkway.jpg", src: mediaUrl("/images/elementary-ball-pit-play.jpg"), alt: "A walkway on the MHIS campus", kind: "image", size: 2097152, dimensions: "2400 × 1600", tags: ["campus"], uploadedAt: "2026-11-20T10:00:00.000Z" },
  { id: id("media"), name: "field-day.png", src: mediaUrl("/images/field-day-student.png"), alt: "Students at field day", kind: "image", size: 1258291, dimensions: "1600 × 1200", tags: ["athletics", "events"], uploadedAt: "2026-10-05T09:00:00.000Z" },
  { id: id("media"), name: "leadership-portrait.png", src: mediaUrl("/images/students-sports-bench.png"), alt: "MHIS leadership portrait", kind: "image", size: 943718, dimensions: "1200 × 900", tags: ["leadership", "portrait"], uploadedAt: "2026-10-01T09:00:00.000Z" },
  { id: id("media"), name: "school-film.mp4", src: mediaUrl("/videos/mhis-video.mp4"), alt: "MHIS school film", kind: "video", size: 28311552, dimensions: "1920 × 1080", tags: ["video", "campus"], uploadedAt: "2026-09-15T09:00:00.000Z" },
  { id: id("media"), name: "ib-world-school.png", src: mediaUrl("/images/ib-world-school-logo.png"), alt: "IB World School logo", kind: "image", size: 51200, dimensions: "800 × 400", tags: ["accreditation"], uploadedAt: "2026-08-20T09:00:00.000Z" },
  { id: id("media"), name: "dp-programme.png", src: mediaUrl("/images/ib-dp-programme-logo.png"), alt: "IB Diploma Programme logo", kind: "image", size: 61440, dimensions: "800 × 400", tags: ["accreditation", "ib"], uploadedAt: "2026-08-20T09:00:00.000Z" },
  { id: id("media"), name: "footer-campus.jpg", src: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "MHIS campus landscape", kind: "image", size: 2306867, dimensions: "2400 × 1600", tags: ["campus", "footer"], uploadedAt: "2026-08-20T09:00:00.000Z" },
];

const users: CmsUser[] = [
  {
    id: id("user"),
    name: "Amira Haddad",
    email: "admin@mhischool.net",
    role: "super-admin",
    state: "active",
    lastActive: "2026-12-07T08:55:00.000Z",
    updatedAt: "2026-08-18T09:00:00.000Z",
  },
  {
    id: id("user"),
    name: "Mariam Adel",
    email: "editor@mhischool.net",
    role: "content-editor",
    state: "active",
    lastActive: "2026-12-07T07:40:00.000Z",
    updatedAt: "2026-09-02T10:00:00.000Z",
  },
  {
    id: id("user"),
    name: "Youssef Kamal",
    email: "media@mhischool.net",
    role: "media-manager",
    state: "active",
    lastActive: "2026-12-06T15:10:00.000Z",
    updatedAt: "2026-10-11T13:00:00.000Z",
  },
  {
    id: id("user"),
    name: "Chris Clark",
    email: "chris.clark@mhischool.net",
    role: "content-editor",
    state: "invited",
    lastActive: "",
    updatedAt: "2026-12-01T09:30:00.000Z",
  },
];

const settings: WebsiteSettings = {
  schoolName: "Manaret Heliopolis International School",
  shortName: "MHIS",
  tagline: "An IB World School in Nasr City, Cairo.",
  email: "info@mhischool.net",
  phonePrimary: "+251 11-318-5286",
  phoneSecondary: "+251 932-196-227",
  address:
    "Hazem Salah Street, Extension of Mostafa El Nahas Street, Nasr City, Cairo, Egypt 11351",
  mapEmbed:
    "https://www.google.com/maps?q=Manaret+Heliopolis+International+School+Nasr+City+Cairo&output=embed",
  hours: [
    { id: id("hours"), days: "Sunday – Wednesday", time: "7:45 AM – 2:30 PM" },
    { id: id("hours"), days: "Thursday", time: "7:45 AM – 12:30 PM" },
    { id: id("hours"), days: "Friday – Saturday", time: "Closed" },
  ],
  social: [
    { id: id("social"), label: "Facebook", href: "https://www.facebook.com/MHISCHOOL" },
    { id: id("social"), label: "Instagram", href: "https://www.instagram.com/mhis.school/" },
    {
      id: id("social"),
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/manaret-heliopolis-international-school/home/",
    },
  ],
  accreditations: ["IB", "CIS", "MSA", "AISA", "College Board", "SENIA", "SPAN"],
  lastPublishedAt: "2026-12-06T14:20:00.000Z",
};

const activity: ActivityEntry[] = [
  {
    id: id("activity"),
    message: "published the Home page",
    actor: "Amira Haddad",
    at: "2026-12-06T14:20:00.000Z",
    kind: "page",
  },
  {
    id: id("activity"),
    message: "saved a draft of Admissions",
    actor: "Mariam Adel",
    at: "2026-12-07T07:45:00.000Z",
    kind: "page",
  },
  {
    id: id("activity"),
    message: "uploaded 6 images to the Media Library",
    actor: "Youssef Kamal",
    at: "2026-12-06T15:10:00.000Z",
    kind: "media",
  },
  {
    id: id("activity"),
    message: "updated office hours in Website settings",
    actor: "Amira Haddad",
    at: "2026-12-05T16:40:00.000Z",
    kind: "settings",
  },
  {
    id: id("activity"),
    message: "created the High School page from the Programme template",
    actor: "Mariam Adel",
    at: "2026-12-04T11:25:00.000Z",
    kind: "page",
  },
  {
    id: id("activity"),
    message: "added the Winter Concert to Events",
    actor: "Mariam Adel",
    at: "2026-12-04T14:00:00.000Z",
    kind: "event",
  },
];

export const seedData: CmsData = {
  pages,
  news,
  events,
  albums,
  staff,
  jobs,
  documents,
  media,
  users,
  settings,
  activity,
};
