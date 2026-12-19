import { ImageFeatureRow } from "@/components/sections/ImageFeatureRow";
import { RelatedLinksGrid } from "@/components/sections/RelatedLinksGrid";
import { mediaUrl } from "@/lib/media";

const rowClassName = "mx-auto w-[min(calc(100%-40px),1180px)] py-8 min-[800px]:py-12";

const experienceRows = [
  {
    title: "Personalized, Real-World",
    description: "MHIS is a global leader in personalized, real-world learning. We offer the full suite of International Baccalaureate programs, including the PYP, MYP, DP, and CP.",
    cardTitle: "Learning",
    cardDescription: "Personalized, Real-world",
    cardLink: "Learning",
    href: "/learn/",
    image: mediaUrl("/images/students-collaborative-learning.jpg"),
    cardTone: "green" as const,
    dividerTone: "brand" as const,
  },
  {
    title: "Extracurricular Activities",
    description: "Our activities program provides diverse options in athletics, academics, arts, and service from Early Years to Grade 12.",
    cardTitle: "Activities",
    cardDescription: "Diverse Options",
    cardLink: "Activities",
    href: "/experience/activities/",
    image: mediaUrl("/images/field-day-student.png"),
    reverse: true,
    cardTone: "yellow" as const,
    cardVariant: "athletics" as const,
    dividerTone: "brand" as const,
  },
  {
    title: "Welcoming and Inclusive",
    description: "MHIS fosters a strong sense of community. With a diverse international community represented, there are opportunities to get involved through the Parent Teacher Organization (PTO), volunteering, and events.",
    cardTitle: "Community",
    cardDescription: "Opportunities for Parent Involvement",
    cardLink: "Community",
    href: "/experience/parent-community/",
    image: mediaUrl("/images/family-sports-bench.jpg"),
    cardTone: "red" as const,
    dividerTone: "soft" as const,
  },
  {
    title: "World Class Campus",
    description: "Our 15-acre campus features flexible learning spaces, certified athletics facilities, professional arts and performance spaces, as well as abundant nature.",
    cardTitle: "MHIS Campus",
    cardDescription: "State-of-the-art facilities",
    cardLink: "Campus",
    href: "/experience/our-campus/",
    image: mediaUrl("/images/mhis-campus-exterior.jpg"),
    reverse: true,
    cardTone: "green" as const,
    dividerTone: "brand" as const,
  },
  {
    title: "Global Connections",
    description: "With 60 years of history, the MHIS Alumni Network offers global connections, mentorship, internships, and networking opportunities.",
    cardTitle: "Alumni",
    cardDescription: "Global Connections",
    cardLink: "Alumni",
    href: "/connect/alumni/",
    image: mediaUrl("/images/elementary-students-event.jpg"),
    patterned: true,
    cardTone: "yellow" as const,
    dividerTone: "brand" as const,
  },
] as const;

export const experienceHeroSlides = [
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "MHIS students learning together" },
  { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "MHIS students collaborating" },
  { image: mediaUrl("/images/field-day-student.png"), alt: "MHIS students participating in activities" },
  { image: mediaUrl("/images/family-sports-bench.jpg"), alt: "MHIS families and community" },
  { image: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "MHIS campus" },
  { image: mediaUrl("/images/elementary-students-event.jpg"), alt: "MHIS community event" },
] as const;

export function ExperienceFeatureRows() {
  return (
    <div>
      {experienceRows.map((row) => (
        <ImageFeatureRow
          key={row.title}
          {...row}
          className={rowClassName}
          description={<p>{row.description}</p>}
        />
      ))}
    </div>
  );
}

const experienceActions = [
  { href: "/join/admissions/", label: "Admissions", variant: "yellow" as const },
  { href: "/join/careers/", label: "Careers", variant: "green" as const },
  { href: "/explore/our-school/", label: "Our School", variant: "yellow" as const },
] as const;

export function ExperienceActions() {
  return (
    <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-12 min-[800px]:py-20" aria-label="Explore MHIS">
      <RelatedLinksGrid items={experienceActions} ariaLabel="Explore MHIS" />
    </section>
  );
}
