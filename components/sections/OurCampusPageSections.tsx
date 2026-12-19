import { FeaturedImageAccordion, type FeaturedImageAccordionItem } from "@/components/sections/FeaturedImageAccordion";

const campusItems: readonly FeaturedImageAccordionItem[] = [
  {
    id: "innovative-learning",
    label: "Innovative Learning Environments",
    description: (
      <p>
        Classrooms are equipped with the latest technology and resources, supporting the school&apos;s commitment to personalized and flexible learning approaches.
      </p>
    ),
    image: "/images/elementary-blocks-learning.jpg",
    href: "/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "green-spaces",
    label: "Expansive Green Spaces",
    description: (
      <p>
        The campus is designed with open, green spaces that offer a refreshing environment for learning, play, and relaxation, fostering a strong connection to nature.
      </p>
    ),
    image: "/images/mhis-campus-exterior.jpg",
    variant: "yellow",
    href: "/",
    actionLabel: <>Discover<br />More</>,
  },
  {
    id: "community-centric",
    label: "Community-Centric",
    description: (
      <p>
        The campus layout promotes a sense of community, with collaborative spaces that invite students, teachers, and families to engage and connect.
      </p>
    ),
    image: "/images/school-community-event.jpg",
    href: "/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "security-accessibility",
    label: "Security and Accessibility",
    description: (
      <p>
        A safe and secure environment, with 24/7 security and accessibility features that ensure all students can navigate the campus comfortably.
      </p>
    ),
    image: "/images/elementary-building-blocks.jpg",
    href: "/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
  {
    id: "arts-performance",
    label: "Arts and Performance Spaces",
    description: (
      <p>
        Dedicated studios and performance spaces for music, visual arts, and drama encourage students to explore their creativity and showcase their talents.
      </p>
    ),
    image: "/images/elementary-students-event.jpg",
    href: "/",
    actionLabel: <>Discover<br />More</>,
    variant: "yellow",
  },
];

export function OurCampusAccordion() {
  return (
    <FeaturedImageAccordion
      items={campusItems}
      ariaLabel="our-campus-features"
      showHeading={false}
      className="our-campus-accordion !pt-0"
    />
  );
}
