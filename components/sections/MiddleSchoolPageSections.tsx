"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

import { FeaturedImageAccordion, type FeaturedImageAccordionItem } from "@/components/sections/FeaturedImageAccordion";
import { PromotionCards } from "@/components/sections/PromotionCards";
import { mediaUrl } from "@/lib/media";

export function MiddleSchoolIntroduction() {
  return (
    <section className="elementary-intro middle-intro">
      <header className="elementary-section-heading">
        <p>Discover MHIS</p>
        <h1>Middle School</h1>
        <span aria-hidden="true" />
      </header>
      <article className="elementary-welcome-card middle-welcome-card">
        <div className="elementary-welcome-card__content">
          <h2>Welcome!</h2>
          <p>Our Middle School is a vibrant learning community where students are encouraged to develop critical thinking, agency, and a global perspective. We are committed to helping students grow into principled global citizens through inquiry-based learning and community engagement.</p>
        </div>
        <div className="elementary-welcome-card__media">
          <video controls muted playsInline preload="metadata" poster={mediaUrl("/images/elementary-friends-play-area.jpg")}>
            <source src="https://resources.finalsite.net/videos/t_video_mp4_1080/v1730266951/icsaddiseduet/j6cxne9jilgzdhm025oq/KristineA_2ndTake_Final_WebOptimized_1.mp4" type="video/mp4" />
          </video>
        </div>
      </article>
    </section>
  );
}

const learningItems: readonly FeaturedImageAccordionItem[] = [
  {
    id: "myp",
    label: "Learning in the Middle Years Programme",
    description: <p>As an IB Middle Years Programme school, MHIS delivers a rigorous, skills-based curriculum that fosters interdisciplinary understanding. The MYP equips students to navigate complex real-world issues and prepares them for success in high school and beyond.</p>,
    image: mediaUrl("/images/elementary-student-play-area.jpg"),
    href: "/learn/ib/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "agency",
    label: "Personalized Learning and Student Agency",
    description: <p>Our approach empowers students to co-create their learning experience. Supported by diverse and experienced faculty, students shape their educational journey around their interests, strengths, challenges, and individual learning needs.</p>,
    image: mediaUrl("/images/elementary-student-play-area-2.jpg"),
    href: "/learn/middle-school/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "service",
    label: "Community Engagement and Service Learning",
    description: <p>Service learning and community engagement are central to our curriculum. Students participate in projects that encourage principled action and help them understand their role in local and global contexts, in line with our mission to “do our best with Africa and our world.”</p>,
    image: mediaUrl("/images/elementary-students-event.jpg"),
    href: "/learn/service-learning/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "sel",
    label: "Social-Emotional Learning",
    description: <p>Our Advisory Program supports students at a unique developmental stage. It emphasizes social-emotional learning, helps students transition from the Primary Years Programme, and aligns with ISCA and AISA standards.</p>,
    image: mediaUrl("/images/elementary-student-play-area-3.jpg"),
    href: "/learn/student-support/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
];

export function MiddleSchoolLearningApproaches() {
  return <FeaturedImageAccordion eyebrow="Learning Approaches" title="Learning at Middle School" items={learningItems} ariaLabel="middle-learning" className="featured-image-accordion--wash" />;
}

export function MiddleSchoolPrincipalFeature() {
  return (
    <section className="elementary-principal-feature middle-principal-feature">
      <div className="elementary-principal-feature__image">
        <Image src={mediaUrl("/images/students-sports-bench.png")} alt="Nicole Schmidt, Middle School Principal" width={257} height={257} />
      </div>
      <blockquote>
        <p>“At MHIS, we aim to nurture, challenge and empower our Middle School students. We want our Middle School to be a place of growth and joy, where learning is meaningful, relationships are strong and everyone is proud to be part of the journey.”</p>
        <cite>Nicole Schmidt<br />Middle School Principal</cite>
      </blockquote>
    </section>
  );
}

type MiddleStat = { readonly value: string; readonly label: string; readonly detail: string; readonly image: string };
const middleStats: readonly MiddleStat[] = [
  { value: "220+", label: "Students", detail: "From Grade 6 to 8", image: mediaUrl("/images/school-community-event.jpg") },
  { value: "65", label: "After-School Activities", detail: "To Enhance the School Experience", image: mediaUrl("/images/middle-school-students-group.jpg") },
  { value: "41", label: "Nationalities", detail: "Represented Among Students", image: mediaUrl("/images/elementary-student-play-area.jpg") },
  { value: "7", label: "Sports Teams", detail: "To Compete Against Other Schools", image: mediaUrl("/images/elementary-friends-event.jpg") },
];

export function MiddleSchoolStatistics() {
  return (
    <section className="elementary-statistics middle-statistics" aria-label="Middle School statistics">
      {middleStats.map((stat) => (
        <article key={stat.label} className="elementary-stat-tile" tabIndex={0}>
          <div className="elementary-stat-tile__background" style={{ backgroundImage: `linear-gradient(rgb(37 59 59 / 49%), rgb(37 59 59 / 49%)), url(${stat.image})` }} />
          <div className="elementary-stat-tile__inner">
            <strong>{stat.value}</strong>
            <h2>{stat.label}</h2>
            <p>{stat.detail}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

type Testimonial = { readonly name: string; readonly image: string; readonly href: string };
const middleTestimonials: readonly Testimonial[] = [
  { name: "Liyou", image: mediaUrl("/images/elementary-student-inflatable-play.jpg"), href: "#video-liyou" },
  { name: "Rayyan", image: mediaUrl("/images/elementary-students-event.jpg"), href: "#video-rayyan" },
  { name: "Francesca", image: mediaUrl("/images/elementary-student-play-area-3.jpg"), href: "#video-francesca" },
  { name: "Robert", image: mediaUrl("/images/students-community-heart-activity.jpg"), href: "#video-robert" },
  { name: "Rania", image: mediaUrl("/images/elementary-student-play-area-2.jpg"), href: "#video-rania" },
];

export function MiddleSchoolTestimonials() {
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, middleTestimonials.length - 3);

  return (
    <section className="elementary-testimonials middle-testimonials" aria-labelledby="middle-testimonials-title">
      <h2 id="middle-testimonials-title">Student Voices</h2>
      <div className="elementary-testimonials__carousel">
        <button type="button" aria-label="Previous testimonial" onClick={() => setIndex((current) => Math.max(0, current - 1))}>‹</button>
        <div className="elementary-testimonials__viewport">
          <div className="elementary-testimonials__track" style={{ transform: `translateX(calc(-${index} * (33.333% + 7.333px)))` }}>
            {middleTestimonials.map((testimonial) => (
              <Link key={testimonial.name} href={testimonial.href} className="elementary-testimonial-card">
                <Image src={testimonial.image} alt={`${testimonial.name} testimonial`} fill sizes="(min-width: 701px) 33vw, 100vw" />
                <span className="elementary-testimonial-card__overlay" />
                <span className="elementary-testimonial-card__content"><strong>{testimonial.name}</strong><small>Student testimonial</small></span>
                <span className="elementary-testimonial-card__play" aria-hidden="true">▶</span>
              </Link>
            ))}
          </div>
        </div>
        <button type="button" aria-label="Next testimonial" onClick={() => setIndex((current) => Math.min(maxIndex, current + 1))}>›</button>
      </div>
    </section>
  );
}

const middleNews = [
  { title: "#EverydayMHIS: Making birdhouses with our Early Years and Middle School learners!", date: "Oct 9, 2026", image: mediaUrl("/images/students-community-heart-activity.jpg"), href: "https://www.instagram.com/" },
  { title: "Celebrating Languages and Diversity at MHIS", date: "Sep 24, 2026", image: mediaUrl("/images/elementary-students-event.jpg"), href: "/connect/news-stories/" },
  { title: "MHIS Teacher Launches Seventh Travel Book", date: "Aug 20, 2026", image: mediaUrl("/images/elementary-student-play-area-3.jpg"), href: "/connect/news-stories/" },
] as const;

export function MiddleSchoolNews() {
  return (
    <section className="elementary-news middle-news" aria-labelledby="middle-news-title">
      <h2 id="middle-news-title">Middle School News and Happenings</h2>
      <div className="elementary-news__grid">
        {middleNews.map((item) => (
          <article key={item.title}>
            <Link href={item.href}><Image src={item.image} alt={item.title} width={600} height={900} /></Link>
            <h3><Link href={item.href}>{item.title}</Link></h3>
            <time>{item.date}</time>
          </article>
        ))}
      </div>
      <button type="button" className="elementary-news__more">More News</button>
    </section>
  );
}

const middlePromotions = [
  { title: "Join us: Admissions", href: "/join/admissions/", image: mediaUrl("/images/early-years-group-activity.jpg"), variant: "yellow" as const },
  { title: "Activities Program", href: "/experience/activities/", image: mediaUrl("/images/field-day-student.png"), variant: "green" as const },
  { title: "The IB at MHIS", href: "/learn/ib/", image: mediaUrl("/images/elementary-friends-play-area.jpg"), variant: "yellow" as const },
];

export function MiddleSchoolPromotions() {
  return <PromotionCards items={middlePromotions} ariaLabel="Middle School links" className="middle-promotions" />;
}
