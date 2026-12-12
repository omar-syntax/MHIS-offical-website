"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";

import { DiamondButton } from "@/components/ui/DiamondButton";
import { partnerLogos } from "@/lib/constants/partners";
import { mediaUrl } from "@/lib/media";

type LearningItem = {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  readonly image: string;
  readonly href?: string;
  readonly actionLabel?: ReactNode;
};

const learningItems: readonly LearningItem[] = [
  {
    id: "pathways",
    label: "Learning & Graduation Pathways",
    description:
      "After completing the MYP in Grades 9 and 10, MHIS High School students can choose from four internationally recognized pathways to graduation. These pathways are designed to support each student's strengths, interests, and aspirations.",
    image: mediaUrl("/images/early-years-group-activity.jpg"),
    href: "/assets/docs/e0e994d21c3d8b.pdf",
    actionLabel: <>Learning<br />Pathways</>,
  },
  {
    id: "futures",
    label: "Futures Guidance",
    description:
      "Our dedicated counseling team works closely with students throughout high school, offering personalized guidance for university applications, future planning, and scholarships. We help every graduate find a best-fit university or post-secondary program.",
    image: mediaUrl("/images/elementary-friends-play-area.jpg"),
  },
  {
    id: "citizenship",
    label: "Global Citizenship and Service Learning",
    description:
      "Service learning is a core part of the MHIS experience. Students engage with local and global communities through service clubs, leadership opportunities, and sustainable partnerships that develop principled action and global citizenship.",
    image: mediaUrl("/images/student-ice-cream-event.jpg"),
    href: "/learn/service-learning/",
    actionLabel: <>Discover<br />More</>,
  },
];

export function HighSchoolWelcome() {
  return (
    <section className="mx-auto mt-14 w-[min(calc(100%-40px),1180px)] min-[900px]:mt-20" aria-labelledby="high-school-welcome-title">
      <header className="mb-8 text-center">
        <p className="mb-2 font-ui text-xs font-bold uppercase tracking-[0.22em] text-muted">Discover MHIS</p>
        <h1 id="high-school-welcome-title" className="m-0 font-serif text-[clamp(2.75rem,6vw,4.375rem)] font-normal leading-[1.05] text-ink">High School</h1>
        <div className="mx-auto mt-5 h-3 w-36 bg-[url('/assets/intro-diamond-ornament.svg')] bg-contain bg-center bg-no-repeat opacity-80" aria-hidden="true" />
      </header>

      <article className="relative grid overflow-hidden bg-brand text-on-brand min-[900px]:grid-cols-[0.9fr_1.1fr]">
        <div className="relative z-10 flex flex-col justify-center p-8 min-[700px]:p-12">
          <h2 className="m-0 mb-4 font-serif text-4xl font-normal tracking-[0.05em]">Welcome!</h2>
          <p className="m-0 max-w-[36rem] font-ui text-[15px] leading-[1.87]">
            At MHIS High School, we empower students to take ownership of their education through a flexible, globally recognized curriculum that prepares them for life beyond graduation. Students can choose from four different graduation pathways, and they receive personalized support to reach their highest potential.
          </p>
        </div>
        <div className="relative z-10 min-h-[250px] bg-black min-[900px]:min-h-[476px]">
          <video className="block h-full min-h-[250px] w-full object-cover min-[900px]:min-h-[476px]" controls playsInline preload="metadata" poster={mediaUrl("/images/students-community-heart-activity.jpg")}>
            <source src="https://resources.finalsite.net/videos/t_video_mp4_1080/v1755162670/icsaddiseduet/qfwodzr6uzt04pgfczxj/TinaSantilli_Edits_13Aug.mp4" type="video/mp4" />
            Your browser does not support the video element.
          </video>
        </div>
      </article>
    </section>
  );
}

function DocumentLink({ href, children, external = false }: { readonly href: string; readonly children: ReactNode; readonly external?: boolean }) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group inline-flex min-h-14 items-center justify-center bg-brand px-7 pr-14 font-ui text-xs font-bold uppercase tracking-[0.08em] text-on-brand no-underline transition-colors duration-300 hover:bg-ink focus-visible:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-2"
    >
      <span className="relative">{children}<span className="absolute -right-8 top-1/2 text-lg font-normal transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1" aria-hidden="true">→</span></span>
    </a>
  );
}

export function HighSchoolDocuments() {
  return (
    <nav className="mx-auto flex w-[min(calc(100%-40px),1180px)] flex-wrap justify-center gap-5 pb-16 pt-8 min-[650px]:gap-12" aria-label="High School resources">
      <DocumentLink href="/assets/docs/7e07ec4168537b.pdf" external>High School Profile</DocumentLink>
      <DocumentLink href="/assets/docs/9d5b0dd551085c.pdf">Course Catalog</DocumentLink>
    </nav>
  );
}

export function HighSchoolLearningAccordion() {
  const [activeId, setActiveId] = useState(learningItems[0].id);
  const activeItem = learningItems.find((item) => item.id === activeId) ?? learningItems[0];

  return (
    <section className="relative overflow-hidden bg-brand-wash py-16 min-[1000px]:py-28" aria-labelledby="high-school-learning-title">
      <div className="mx-auto w-[min(calc(100%-40px),1204px)]">
        <header className="mb-10 text-center">
          <h2 id="high-school-learning-title" className="m-0 font-serif text-[clamp(2.75rem,5.7vw,4.375rem)] font-normal leading-[1.06] text-ink">High School Learning</h2>
        </header>

        <div className="grid min-[1000px]:grid-cols-[0.82fr_1fr]">
          <nav className="border border-border bg-[#f2f0f0] p-5 min-[1000px]:min-h-[39rem] min-[1000px]:p-10" role="tablist" aria-label="High School learning themes">
            {learningItems.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  id={`learning-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`learning-panel-${item.id}`}
                  className={`relative block w-full border-0 border-b border-border bg-transparent py-4 text-left font-serif text-[clamp(1.25rem,2.1vw,2rem)] font-normal leading-tight text-muted transition-colors duration-300 hover:text-brand focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft ${active ? "text-brand" : ""}`}
                  onClick={() => setActiveId(item.id)}
                >
                  {active ? <span className="absolute -left-9 top-1/2 h-7 w-7 -translate-y-1/2 rotate-45 bg-brand-soft" aria-hidden="true" /> : null}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="relative min-[1000px]:-ml-10 min-[1000px]:self-center">
            <AnimatePresence initial={false} mode="wait">
              <motion.article
                key={activeItem.id}
                id={`learning-panel-${activeItem.id}`}
                role="tabpanel"
                aria-labelledby={`learning-tab-${activeItem.id}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative bg-surface shadow-[5px_16px_36px_rgba(0,0,0,0.2)]"
              >
                <div className="grid min-[700px]:grid-cols-[0.9fr_1.1fr]">
                  <div className="flex flex-col justify-center p-8 min-[700px]:p-10">
                    <h3 className="sr-only">{activeItem.label}</h3>
                    <p className="m-0 font-ui text-base leading-[1.75] text-ink">{activeItem.description}</p>
                    {activeItem.href && activeItem.actionLabel ? (
                      <DiamondButton href={activeItem.href} variant="yellow" ariaLabel={`Discover more about ${activeItem.label}`} className="mt-10 self-start">
                        {activeItem.actionLabel}
                      </DiamondButton>
                    ) : null}
                  </div>
                  <div className="relative min-h-[18rem] min-[700px]:min-h-[31rem]">
                    <Image src={activeItem.image} alt="" fill sizes="(min-width: 1000px) 35vw, 100vw" className="object-cover" />
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

type Pathway = {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly image: string;
  readonly description: ReactNode;
};

const pathways: readonly Pathway[] = [
  { id: "mhis", label: "MHIS Diploma", title: "The MHIS Diploma", image: mediaUrl("/images/school-community-event.jpg"), description: <>All graduates at MHIS receive the MHIS Diploma, accredited by the Middle States Association. Students take MHIS courses and may opt into IB Diploma Programme courses for certificates. All students complete service-learning requirements to graduate.</> },
  { id: "btec", label: "MHIS Diploma with BTEC", title: "The MHIS Diploma with BTEC", image: mediaUrl("/images/middle-school-students-group.jpg"), description: <>Students take MHIS courses and receive a certificate or diploma from the Business &amp; Technology Education Council. They may also take IB Diploma Programme courses as their schedule allows.</> },
  { id: "ibcp", label: "MHIS Diploma with IB CP", title: "The MHIS Diploma with IB Career-related Programme", image: mediaUrl("/images/elementary-student-play-area.jpg"), description: <>Students pursue career-related study through BTEC Business certificate or diploma programs. They also take a minimum of two IB Diploma Programme courses, a language course, and additional requirements.</> },
  { id: "ibdp", label: "MHIS Diploma with the IB DP", title: "The MHIS Diploma with the IB Diploma", image: mediaUrl("/images/elementary-friends-event.jpg"), description: <>MHIS has been authorized to offer the IB Diploma since 1982. Students receive six DP course certificates and complete the DP Core: Theory of Knowledge, Extended Essay, and Creativity, Activity, Service.</> },
  { id: "asu", label: "MHIS Diploma with ASU", title: "MHIS Diploma with ASU", image: mediaUrl("/images/elementary-students-play-area.jpg"), description: <>Students can choose university-recognized dual-enrollment courses and receive credit from both MHIS and Arizona State University. ASU also provides a separate transferable transcript.</> },
];

export function GraduationPathways() {
  const [activeId, setActiveId] = useState(pathways[0].id);
  const active = pathways.find((pathway) => pathway.id === activeId) ?? pathways[0];

  return (
    <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-20 min-[1000px]:py-28" aria-labelledby="graduation-pathways-title">
      <h2 id="graduation-pathways-title" className="mb-10 text-center font-serif text-[clamp(2.5rem,5vw,4rem)] font-normal leading-tight text-ink">Your Personalized Pathway to Graduation</h2>
      <div className="mb-10 flex flex-wrap justify-center gap-1 border-b border-border" role="tablist" aria-label="Graduation pathways">
        {pathways.map((pathway) => (
          <button
            key={pathway.id}
            type="button"
            role="tab"
            aria-selected={active.id === pathway.id}
            aria-controls={`pathway-panel-${pathway.id}`}
            onClick={() => setActiveId(pathway.id)}
            className={`border-0 border-b-[3px] bg-transparent px-4 py-4 text-left font-serif text-lg font-normal text-muted transition-colors duration-300 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft ${active.id === pathway.id ? "border-brand text-brand" : "border-transparent"}`}
          >
            {pathway.label}
          </button>
        ))}
      </div>
      <AnimatePresence initial={false} mode="wait">
        <motion.article
          key={active.id}
          id={`pathway-panel-${active.id}`}
          role="tabpanel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="grid items-center gap-10 min-[700px]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] min-[700px]:gap-12"
        >
          <Image src={active.image} alt="" width={560} height={840} className="aspect-[2/3] w-full object-cover" />
          <div>
            <h3 className="m-0 mb-5 font-serif text-[clamp(2rem,3vw,2.75rem)] font-normal leading-tight text-ink">{active.title}</h3>
            <p className="m-0 max-w-[42rem] font-ui text-base leading-[1.8] text-ink">{active.description}</p>
          </div>
        </motion.article>
      </AnimatePresence>
    </section>
  );
}

export function HighSchoolDivider() {
  return (
    <div className="mx-auto my-12 flex h-8 w-[min(calc(100%-40px),1180px)] items-center gap-8" aria-hidden="true">
      <span className="h-px flex-1 bg-brand" />
      <span className="h-5 w-5 rotate-45 bg-brand-soft" />
      <span className="h-px flex-1 bg-brand" />
    </div>
  );
}

export function HighSchoolPrincipalFeature() {
  return (
    <section className="mx-auto grid w-[min(calc(100%-40px),1180px)] items-center gap-10 py-16 min-[700px]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] min-[700px]:gap-12 min-[1000px]:py-24" aria-labelledby="principal-quote-title">
      <div className="relative aspect-[4/5] min-h-[18rem] overflow-hidden bg-brand-wash">
        <Image src={mediaUrl("/images/elementary-student-inflatable-play.jpg")} alt="" fill sizes="(min-width: 700px) 33vw, 100vw" className="object-cover" />
      </div>
      <blockquote className="m-0 bg-brand-wash p-8 text-brand min-[700px]:p-12">
        <p id="principal-quote-title" className="m-0 font-serif text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.25]">“We get students from all over the world, so it&apos;s vital that they can have a personalized approach to learning in which they can pursue anything from highly academic to highly vocational.”</p>
        <cite className="mt-7 block font-ui text-sm not-italic leading-[1.7] text-ink">Tina Santilli<br />High School Principal</cite>
      </blockquote>
    </section>
  );
}

type Statistic = {
  readonly title: string;
  readonly detail: string;
  readonly image: string;
  readonly kind: "students" | "activities" | "nationalities" | "sports" | "arts" | "service";
};

const statistics: readonly Statistic[] = [
  { title: "270+ Students", detail: "From Grade 9 to Grade 12", image: mediaUrl("/images/school-community-event.jpg"), kind: "students" },
  { title: "60+ After-School Activities", detail: "To enhance the school experience", image: mediaUrl("/images/middle-school-students-group.jpg"), kind: "activities" },
  { title: "47 Nationalities", detail: "Represented among students", image: mediaUrl("/images/early-years-group-activity.jpg"), kind: "nationalities" },
  { title: "23 Sports Teams", detail: "For local and international competition", image: mediaUrl("/images/elementary-student-play-area.jpg"), kind: "sports" },
  { title: "4 Varsity Arts Programs", detail: "For creative exchange", image: mediaUrl("/images/elementary-friends-event.jpg"), kind: "arts" },
  { title: "14 Service Clubs", detail: "Led by students", image: mediaUrl("/images/elementary-friends-play-area.jpg"), kind: "service" },
];

function StatisticIcon({ kind }: { readonly kind: Statistic["kind"] }) {
  const label = { students: "S", activities: "A", nationalities: "G", sports: "T", arts: "C", service: "P" }[kind];
  return <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-current font-serif text-xl" aria-hidden="true">{label}</span>;
}

export function HighSchoolStatistics() {
  return (
    <section className="bg-ink px-5 py-20 text-on-brand min-[800px]:px-10 min-[800px]:py-28" aria-labelledby="high-school-statistics-title">
      <div className="mx-auto w-[min(100%,1180px)]">
        <h2 id="high-school-statistics-title" className="mb-12 text-center font-serif text-[clamp(2.5rem,5vw,4rem)] font-normal">High School by the numbers</h2>
        <div className="grid grid-cols-1 justify-items-center gap-x-10 gap-y-20 min-[520px]:grid-cols-2 min-[900px]:grid-cols-3">
          {statistics.map((statistic) => (
            <article key={statistic.title} tabIndex={0} className="group relative h-[15rem] w-[15rem] rotate-45 outline-none transition-transform duration-500 hover:scale-[1.06] focus-visible:scale-[1.06]">
              <div className="absolute inset-0 overflow-hidden bg-brand">
                <Image src={statistic.image} alt="" fill sizes="240px" className="object-cover opacity-45 transition-transform duration-500 group-hover:scale-110 group-focus-visible:scale-110" />
                <div className="absolute inset-0 bg-ink/65" />
              </div>
              <div className="absolute inset-0 flex -rotate-45 flex-col items-center justify-center px-7 text-center">
                <StatisticIcon kind={statistic.kind} />
                <h3 className="mt-4 max-w-[10rem] font-ui text-lg font-extrabold uppercase leading-tight">{statistic.title}</h3>
                <p className="mt-2 max-w-[10rem] text-sm leading-5 text-on-brand/80 transition-opacity duration-300 group-hover:text-on-brand group-focus-visible:text-on-brand">{statistic.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type Testimonial = { readonly name: string; readonly image: string };
const testimonials: readonly Testimonial[] = [
  { name: "Yanet", image: mediaUrl("/images/elementary-students-event.jpg") },
  { name: "Rowan", image: mediaUrl("/images/elementary-student-inflatable-play.jpg") },
  { name: "Wendy", image: mediaUrl("/images/elementary-student-play-area-3.jpg") },
];

export function HighSchoolTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];

  const move = (direction: number) => {
    setActiveIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-brand px-5 py-20 text-on-brand min-[800px]:px-10 min-[800px]:py-28" aria-labelledby="high-school-testimonials-title">
      <div className="mx-auto w-[min(100%,1180px)]">
        <h2 id="high-school-testimonials-title" className="mb-10 text-center font-serif text-[clamp(2.5rem,5vw,4rem)] font-normal">Student testimonials</h2>
        <div className="flex items-center justify-center gap-4">
          <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)} className="flex h-12 w-12 shrink-0 items-center justify-center border border-on-brand/50 bg-transparent text-2xl text-on-brand transition-colors hover:bg-brand-soft hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-brand">←</button>
          <div className="relative flex h-[28rem] w-full max-w-[24rem] items-center justify-center overflow-hidden min-[700px]:h-[30rem]">
            <AnimatePresence initial={false} mode="wait">
              <motion.article key={active.name} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.35, ease: "easeOut" }} className="relative h-full w-full overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.32)]">
                <button type="button" aria-label={`Play ${active.name}'s testimonial`} onClick={() => window.dispatchEvent(new CustomEvent("mhis:testimonial-request", { detail: { name: active.name } }))} className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-brand-soft text-ink shadow-lg transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-brand">▶</button>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 to-transparent px-7 pb-7 pt-24">
                  <h3 className="m-0 font-serif text-4xl font-normal">{active.name}</h3>
                  <p className="m-0 mt-1 font-ui text-sm text-on-brand/80">Student testimonial</p>
                </div>
                <button type="button" aria-label={`Play ${active.name}'s testimonial`} className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-brand-soft text-ink shadow-lg transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-brand">▶</button>
              </motion.article>
            </AnimatePresence>
          </div>
          <button type="button" aria-label="Next testimonial" onClick={() => move(1)} className="flex h-12 w-12 shrink-0 items-center justify-center border border-on-brand/50 bg-transparent text-2xl text-on-brand transition-colors hover:bg-brand-soft hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-brand">→</button>
        </div>
        <div className="mt-7 flex justify-center gap-2" aria-label="Testimonial slides">
          {testimonials.map((testimonial, index) => <button key={testimonial.name} type="button" aria-label={`Show ${testimonial.name}'s testimonial`} aria-current={index === activeIndex ? "true" : undefined} onClick={() => setActiveIndex(index)} className={`h-2 w-2 rounded-full border-0 transition-colors ${index === activeIndex ? "bg-brand-soft" : "bg-on-brand/50"}`} />)}
        </div>
      </div>
    </section>
  );
}

type NewsItem = { readonly title: string; readonly date: string; readonly image: string };
const newsItems: readonly NewsItem[] = [
  { title: "Why Belonging Matters: High School Edition", date: "Oct 29, 2026", image: mediaUrl("/images/elementary-student-play-area-2.jpg") },
  { title: "Watch ISSEA Live! MHIS Learners Volleyball, Track and Arts in Action!", date: "Oct 29, 2026", image: mediaUrl("/images/elementary-students-play-area.jpg") },
  { title: "Celebrating Languages and Diversity at MHIS", date: "Sep 24, 2026", image: mediaUrl("/images/students-community-heart-activity.jpg") },
];

export function HighSchoolNews() {
  return (
    <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-20 min-[800px]:py-28" aria-labelledby="high-school-news-title">
      <h2 id="high-school-news-title" className="mb-10 text-center font-serif text-[clamp(2.5rem,5vw,4rem)] font-normal text-ink">High School News and Happenings</h2>
      <div className="grid gap-8 min-[700px]:grid-cols-3">
        {newsItems.map((item) => (
          <article key={item.title}>
            <Link href="/connect/news-stories/" className="block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft">
              <Image src={item.image} alt={item.title} width={600} height={760} className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-105" />
            </Link>
            <h3 className="mt-5 font-serif text-2xl font-normal leading-tight text-ink"><Link href="/connect/news-stories/" className="text-inherit no-underline transition-colors hover:text-brand focus-visible:text-brand">{item.title}</Link></h3>
            <time className="mt-3 block font-ui text-xs text-muted" dateTime="2026-10-29">{item.date}</time>
          </article>
        ))}
      </div>
      <div className="mt-10 text-center"><Link href="/connect/news-stories/" className="inline-flex items-center border border-brand px-7 py-3 font-ui text-xs font-bold uppercase tracking-[0.08em] text-brand no-underline transition-colors hover:bg-brand hover:text-on-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft">More News</Link></div>
    </section>
  );
}

export function UniversityRepresentative() {
  return (
    <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-10 min-[800px]:py-16" aria-labelledby="university-representative-title">
      <Link href="/learn/high-school/university-representative/" className="group relative block h-[21.5rem] overflow-hidden border-8 border-transparent text-on-brand no-underline outline-none ring-inset focus-visible:ring-2 focus-visible:ring-brand-soft">
        <Image src={mediaUrl("/images/early-years-group-activity.jpg")} alt="" fill sizes="(min-width: 800px) 1180px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-110 group-focus-visible:scale-110" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        <span className="absolute inset-2 border border-brand" aria-hidden="true" />
        <span className="absolute inset-0 bg-[url('/assets/intro-diamond-ornament.svg')] bg-[length:215%_auto] bg-center bg-no-repeat opacity-0 transition-[opacity,transform] duration-500 group-hover:scale-105 group-hover:opacity-40 group-focus-visible:scale-105 group-focus-visible:opacity-40" aria-hidden="true" />
        <span className="absolute inset-x-8 bottom-8 z-10 flex flex-col items-start">
          <strong id="university-representative-title" className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-normal">University Representative</strong>
          <span className="mt-4 bg-brand px-6 py-3 font-ui text-xs font-bold uppercase tracking-[0.08em]">Contact</span>
        </span>
      </Link>
    </section>
  );
}

export function UniversityLogoMarquee() {
  const logos = [...partnerLogos, ...partnerLogos];
  return (
    <section className="overflow-hidden bg-brand-wash py-20 min-[800px]:py-28" aria-label="University and learning partners">
      <motion.div className="flex w-max items-center gap-[60px]" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 32, ease: "linear", repeat: Infinity }}>
        {logos.map((logo, index) => (
          <div key={`${logo.src}-${index}`} className="flex h-[60px] w-auto shrink-0 items-center">
            <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="block h-[60px] w-auto max-w-[180px] object-contain" />
          </div>
        ))}
      </motion.div>
    </section>
  );
}

const promotions = [
  { title: "Join us: Admissions", href: "/join/admissions/", image: mediaUrl("/images/early-years-group-activity.jpg"), variant: "yellow" as const },
  { title: "Activities Program", href: "/experience/activities/", image: mediaUrl("/images/elementary-friends-play-area.jpg"), variant: "green" as const },
  { title: "The IB at MHIS", href: "/learn/ib/", image: mediaUrl("/images/student-ice-cream-event.jpg"), variant: "yellow" as const },
];

export function HighSchoolPromotions() {
  return (
    <section className="mx-auto grid w-[min(calc(100%-40px),1180px)] gap-7 py-16 min-[700px]:grid-cols-3 min-[800px]:py-24" aria-label="High School next steps">
      {promotions.map((promotion) => (
        <article key={promotion.title} className="relative aspect-[0.8] overflow-hidden">
          <Image src={promotion.image} alt="" fill sizes="(min-width: 700px) 33vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
          <DiamondButton href={promotion.href} variant={promotion.variant} ariaLabel={promotion.title} className="absolute bottom-7 left-1/2 -translate-x-1/2">
            {promotion.title}
          </DiamondButton>
        </article>
      ))}
    </section>
  );
}

export function IbCandidateDisclaimer() {
  return (
    <p className="mx-auto mb-20 mt-5 w-[min(calc(100%-40px),1180px)] font-ui text-xs leading-[1.6] text-muted min-[800px]:mb-28">
      <em>*MHIS is a Candidate School for the IB MYP and CP. Only schools authorized by the IB Organization can offer any of its four academic programmes: the Primary Years Programme, the Middle Years Programme, the Diploma Programme, or the Career-related Programme. Candidate status gives no guarantee that authorization will be granted. For further information, visit <a href="https://www.ibo.org/" target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-4">www.ibo.org</a>.</em>
    </p>
  );
}
