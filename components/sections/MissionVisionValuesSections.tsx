"use client";

import Image from "next/image";
import { useState } from "react";
import { mediaUrl } from "@/lib/media";

type MissionStatement = {
  readonly label: string;
  readonly text: string;
};

const statements: readonly MissionStatement[] = [
  {
    label: "Our Mission",
    text: "We nurture the talents, character and intellect of all learners, challenging them to be a positive influence and empowering them to excel in their world.",
  },
  {
    label: "Our Vision",
    text: "To be our best with Africa and our world.",
  },
];

export function MissionVisionStatements() {
  return (
    <section className="mv-statements" aria-labelledby="mission-vision-title">
      <h2 id="mission-vision-title" className="sr-only">
        Mission and Vision
      </h2>
      {statements.map((statement) => (
        <article key={statement.label} className="mv-statement">
          <h3 className="mv-statement__label">{statement.label}</h3>
          <p>{statement.text}</p>
        </article>
      ))}
    </section>
  );
}

const galleryImages = [
  { src: mediaUrl("/images/student-ice-cream-event.jpg"), alt: "MHIS students learning together" },
  { src: mediaUrl("/images/elementary-students-play-area.jpg"), alt: "MHIS students participating in school life" },
  { src: mediaUrl("/images/elementary-student-inflatable-play.jpg"), alt: "MHIS students sharing an activity" },
] as const;

export function MissionVisionGallery() {
  return (
    <section className="mv-gallery" aria-labelledby="mv-gallery-title">
      <h2 id="mv-gallery-title" className="sr-only">
        The MHIS Way gallery
      </h2>
      {galleryImages.map((image) => (
        <figure key={image.src}>
          <Image src={image.src} alt={image.alt} width={800} height={600} sizes="(min-width: 900px) 33vw, 100vw" />
        </figure>
      ))}
    </section>
  );
}

type StrategicPriority = {
  readonly title: string;
  readonly paragraphs: readonly string[];
};

const strategicPriorities: readonly StrategicPriority[] = [
  {
    title: "Priority 1 - Achieving highly effective and progressive learning",
    paragraphs: [
      "We want our students to have modern, innovative, research-based learning experiences.",
      "This will allow them to harness their full potential in an ever-changing educational world and prepare them for a bright future at MHIS and beyond.",
      "We want to realize this by making MHIS a full IB continuum school that uses a highly effective and progressive learning approach.",
      "This will enable MHIS to adopt the best learning practices and offer a highly personalized learning experience.",
    ],
  },
  {
    title: "Priority 2: Strengthening global citizenship",
    paragraphs: [
      "We want our students to be their best with Egypt, Africa, and the world by deepening their connections with other cultures.",
      "This will give students the knowledge and skills to be impactful and empathetic global citizens.",
      "We will also strengthen environmental care, sustainability, and relationships with the wider community.",
    ],
  },
  {
    title: "Priority 3: Enhancing well-being, inclusion, and belonging",
    paragraphs: [
      "We want to elevate social and emotional learning so every student can be physically, mentally, and emotionally well.",
      "We want diversity, equity, inclusion, justice, and belonging to be at the heart of the MHIS culture.",
      "We also want personalized pathways and transitions for every student.",
    ],
  },
  {
    title: "Priority 4: Embracing innovation",
    paragraphs: [
      "We want our educational experience to spark experimentation and fearless risk-taking.",
      "We want to invest in new ideas and technological advances.",
      "We want to turn good ideas into practice through continuous experimentation, learning, and improvement.",
    ],
  },
];

export function StrategicPlanAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="strategic-plan" aria-labelledby="strategic-plan-title">
      <header className="strategic-plan__header">
        <h2 id="strategic-plan-title">Strategic Plan</h2>
        <p>
          This strategic statement explains how we want to deepen our commitment to the MHIS mission and vision. It describes four strategic priorities where we will focus our passion, energy, and resources over the next three years.
        </p>
      </header>

      <div className="strategic-plan__accordion">
        {strategicPriorities.map((priority, index) => {
          const isOpen = openIndex === index;
          const contentId = `strategic-priority-${index + 1}`;

          return (
            <article key={priority.title} className={`strategic-plan__panel ${isOpen ? "is-open" : ""}`}>
              <h3>
                <button
                  type="button"
                  className="strategic-plan__trigger"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  {priority.title}
                </button>
              </h3>
              <div id={contentId} className="strategic-plan__content" hidden={!isOpen}>
                {priority.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraph}>
                    {paragraphIndex === 0 ? <strong>{paragraph}</strong> : paragraph}
                  </p>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
