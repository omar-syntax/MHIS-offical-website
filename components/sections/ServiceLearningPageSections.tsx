"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { mediaUrl } from "@/lib/media";

const storyItems = [
  { title: "Impact Beyond the Classroom: Exploring TUTs at MHIS", date: "Sep 10, 2026", datetime: "2026-09-10", image: mediaUrl("/images/school-community-event.jpg") },
  { title: "How a Sheep on Campus is Enhancing the MHIS Scholarship Program", date: "Sep 3, 2026", datetime: "2026-09-03", image: mediaUrl("/images/middle-school-students-group.jpg") },
  { title: "Breaking the Stigma: Students Take Action to Raise Awareness on Menstrual Health", date: "May 21, 2026", datetime: "2026-05-21", image: mediaUrl("/images/elementary-student-play-area.jpg") },
  { title: "MHIS Community Donates 400,000 ETB to Support Children with Cancer", date: "Mar 24, 2026", datetime: "2026-03-24", image: mediaUrl("/images/early-years-group-activity.jpg") },
  { title: "Reflection to Responsibility: Students Dig Deep at Global Service Summit", date: "Nov 18, 2025", datetime: "2025-11-18", image: mediaUrl("/images/elementary-friends-event.jpg") },
  { title: "Student Leadership Creates Local Impact and Regional Inspiration", date: "Oct 9, 2025", datetime: "2025-10-09", image: mediaUrl("/images/elementary-friends-play-area.jpg") },
  { title: "Egyptian Studies Class Makes Donation to Support Orphanages", date: "May 19, 2025", datetime: "2025-05-19", image: mediaUrl("/images/student-ice-cream-event.jpg") },
  { title: "Empowering Innovation: MHIS Student Brings 3D-Printed Hope", date: "Apr 14, 2025", datetime: "2025-04-14", image: mediaUrl("/images/elementary-students-play-area.jpg") },
  { title: "Muralist Brings Inspiration, Celebration, Legacy to MHIS Walls", date: "Mar 11, 2025", datetime: "2025-03-11", image: mediaUrl("/images/elementary-student-inflatable-play.jpg") },
  { title: "Community Cultivates Change Through Urban Farming at Brook Hills", date: "Feb 6, 2025", datetime: "2025-02-06", image: mediaUrl("/images/students-community-heart-activity.jpg") },
] as const;

export function ServiceLearningIntroduction() {
  return (
    <section className="mx-auto grid w-[min(calc(100%-40px),1180px)] gap-10 py-16 min-[800px]:grid-cols-2 min-[800px]:gap-16 min-[800px]:py-24" aria-labelledby="service-introduction-title">
      <div>
        <h1 id="service-introduction-title" className="sr-only">Service Learning</h1>
        <p className="m-0 mb-7 font-ui text-lg leading-[1.75] text-ink">At MHIS, our commitment to service learning is deeply rooted in our mission to empower students to make a positive impact on our world and guided by our strategic plan to foster the development of global citizens. Service and community engagement are integral to the MHIS experience, woven into all subject areas from elementary through high school. Our goal is to nurture compassionate, proactive individuals who are equipped to contribute meaningfully to society.</p>
        <p className="m-0 font-ui text-lg leading-[1.75] text-ink"><strong className="mb-1 block text-[1.35rem] leading-[1.4] text-brand">Service learning at MHIS connects classroom knowledge with real-world action.</strong>Whether it is through a science project that addresses environmental challenges, a social studies initiative that explores community needs, or a creative arts project that raises awareness, students are encouraged to apply their learning to make a difference.</p>
      </div>
      <blockquote className="m-0 bg-brand-wash p-8 text-brand min-[800px]:p-10">
        <p className="m-0 font-serif text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.25]">“Our community engagement curriculum focuses on creating authentic, sustainable learning experiences. We hope to have a positive impact in our community and on our students for years to come.”</p>
        <cite className="mt-7 block font-ui text-sm not-italic leading-[1.7] text-ink">Marc Francis<br />Middle School Service Learning Coordinator</cite>
      </blockquote>
    </section>
  );
}

export function ServiceStories() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const [step, setStep] = useState(0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const updateLayout = () => {
      const viewportWidth = viewportRef.current?.clientWidth ?? 0;
      const nextVisibleCount = window.innerWidth <= 550 ? 1 : window.innerWidth <= 900 ? 2 : 4;
      const gap = 24;
      const cardWidth = nextVisibleCount > 0 ? (viewportWidth - gap * (nextVisibleCount - 1)) / nextVisibleCount : 0;
      setVisibleCount(nextVisibleCount);
      setStep(cardWidth + gap);
      setIndex((current) => Math.min(current, Math.max(storyItems.length - nextVisibleCount, 0)));
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const maxIndex = Math.max(storyItems.length - visibleCount, 0);
  const move = (direction: number) => setIndex((current) => Math.min(Math.max(current + direction, 0), maxIndex));

  return (
    <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-12 min-[800px]:py-20" aria-labelledby="service-stories-title">
      <h2 id="service-stories-title" className="mb-9 text-center font-serif text-[clamp(2.25rem,4vw,3.25rem)] font-normal text-ink">Our Stories</h2>
      <div className="flex items-center gap-3">
        <button type="button" aria-label="Previous stories" onClick={() => move(-1)} disabled={index === 0} className="flex h-11 w-11 shrink-0 items-center justify-center border-0 bg-transparent text-3xl text-brand transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft disabled:cursor-not-allowed disabled:opacity-30">←</button>
        <div ref={viewportRef} className="min-w-0 flex-1 overflow-hidden">
          <motion.div className="flex gap-6" animate={{ x: -(index * step) }} transition={{ duration: 0.45, ease: [0.77, 0, 0.175, 1] }}>
            {storyItems.map((story) => (
              <article key={story.title} className="w-full shrink-0 min-[551px]:w-[calc((100%-24px)/2)] min-[901px]:w-[calc((100%-72px)/4)]">
                <Link href="/connect/news-stories/" className="block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft">
                  <Image src={story.image} alt={story.title} width={500} height={750} className="aspect-[2/3] w-full object-cover transition-transform duration-500 hover:scale-105" />
                </Link>
                <h3 className="mt-4 font-serif text-xl font-normal leading-[1.2] text-ink"><Link href="/connect/news-stories/" className="text-inherit no-underline transition-colors duration-300 hover:text-brand focus-visible:text-brand">{story.title}</Link></h3>
                <time dateTime={story.datetime} className="mt-2 block font-ui text-xs uppercase tracking-[0.08em] text-muted">{story.date}</time>
              </article>
            ))}
          </motion.div>
        </div>
        <button type="button" aria-label="Next stories" onClick={() => move(1)} disabled={index === maxIndex} className="flex h-11 w-11 shrink-0 items-center justify-center border-0 bg-transparent text-3xl text-brand transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft disabled:cursor-not-allowed disabled:opacity-30">→</button>
      </div>
      <div className="mt-7 flex justify-center gap-2" aria-label="Story slides">
        {Array.from({ length: maxIndex + 1 }, (_, dotIndex) => (
          <button key={dotIndex} type="button" aria-label={`Show stories ${dotIndex + 1}`} aria-current={dotIndex === index ? "true" : undefined} onClick={() => setIndex(dotIndex)} className={`h-2.5 w-2.5 rounded-full border-0 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft ${dotIndex === index ? "bg-brand" : "bg-line"}`} />
        ))}
      </div>
    </section>
  );
}

export function ServiceLearningDevelopment() {
  return (
    <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-16 min-[800px]:py-24" aria-labelledby="service-development-title">
      <h2 id="service-development-title" className="mb-10 text-center font-serif text-[clamp(2.25rem,4vw,3.25rem)] font-normal leading-tight text-ink">Service Learning from Early Years to Grade 12</h2>
      <div className="grid gap-10 font-ui text-lg leading-[1.75] text-ink min-[800px]:grid-cols-2 min-[800px]:gap-16">
        <div>
          <p className="m-0 mb-7">From an early age, students engage in service activities that instill the importance of giving back. As they progress through the school, students can take the lead in creating their own student-led service projects, allowing them to explore their passions, develop leadership skills, and drive change in areas they care about.</p>
          <p className="m-0">Our approach is enhanced by partnerships with local and international organizations, NGOs, and non-profits. These collaborations connect our school community with a larger network of people working toward common goals, both locally and globally.</p>
        </div>
        <div>
          <p className="m-0 mb-7 text-[1.35rem] font-bold leading-[1.45] text-brand">At MHIS, service is not just an activity; it&apos;s a reflection of our values and a vital component of our educational approach.</p>
          <p className="m-0">By integrating community engagement into every aspect of their learning, we aim to inspire students to become active, thoughtful global citizens who are ready to make a lasting, positive impact on the world.</p>
        </div>
      </div>
    </section>
  );
}

const serviceClubs: readonly { title: string; description: string; tone: "brand" | "soft" }[] = [
  { title: "Project Burayu", tone: "brand", description: "This club addresses critical issues like water scarcity, sustainability, and community well-being. It directly engages students in innovative and impactful service, mirroring MHIS’s focus on making meaningful contributions to local communities and global challenges." },
  { title: "Enat Energy", tone: "brand", description: "Providing affordable renewable energy solutions to underserved communities connects global challenges like climate change with local action. The focus on gender equality and economic development also aligns with MHIS’s values of inclusivity and leadership." },
  { title: "Dot Connections", tone: "soft", description: "By fostering collaboration between NGOs and raising awareness for important causes, this club supports MHIS’s mission to develop globally engaged and responsible citizens." },
  { title: "Students for Sustainability (SFS)", tone: "brand", description: "As a club committed to environmental stewardship and sustainability, SFS supports MHIS’s goal of becoming a greener institution through education and hands-on projects." },
  { title: "Project Mekedonia", tone: "soft", description: "This project supports vulnerable populations through direct service and community engagement. It reflects MHIS’s values of inclusivity, empathy, and lasting community impact." },
  { title: "Read to the Future", tone: "brand", description: "This club builds relationships with local schools while promoting education and leadership skills in the community." },
];

export function ServiceClubs() {
  return (
    <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-16 min-[800px]:py-24" aria-labelledby="service-clubs-title">
      <h2 id="service-clubs-title" className="mb-10 text-center font-serif text-[clamp(2.25rem,4vw,3.25rem)] font-normal leading-tight text-ink">Examples of Student-led Service Clubs</h2>
      <div className="grid gap-6 min-[601px]:grid-cols-2 min-[851px]:grid-cols-3">
        {serviceClubs.map((club) => (
          <article key={club.title} className={`relative min-h-[19rem] overflow-hidden p-8 text-ink ${club.tone === "soft" ? "bg-brand-soft" : "bg-brand"}`}>
            <h3 className="relative z-10 m-0 mb-5 font-serif text-[clamp(1.75rem,3vw,2rem)] font-normal leading-tight">{club.title}</h3>
            <p className="relative z-10 m-0 font-ui text-[15px] leading-[1.6]">{club.description}</p>
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3 bg-[url('/assets/elementary-ribbon-pattern.svg')] bg-repeat-x [background-position:center] [background-size:auto_12px]" />
          </article>
        ))}
      </div>
    </section>
  );
}

export function ServiceFeatureImage() {
  return (
    <section className="w-full overflow-hidden py-8 min-[800px]:py-14" aria-label="MHIS students participating in community service">
      <Image src={mediaUrl("/images/students-community-heart-activity.jpg")} alt="MHIS students participating in community service" width={1600} height={800} className="block h-[clamp(280px,50vw,650px)] w-full object-cover object-center" />
    </section>
  );
}
