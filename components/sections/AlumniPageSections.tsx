import Image from "next/image";
import type { ReactNode } from "react";

import { ImageButtonPostGrid, type ImageButtonPostGridItem } from "@/components/sections/ImageButtonPostGrid";
import { WideRibbonVideo } from "@/components/sections/WideRibbonVideo";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ImageButton } from "@/components/ui/ImageButton";
import { mediaUrl } from "@/lib/media";
const alumniNews: readonly ImageButtonPostGridItem[] = [
  {
    title: "Alumni Spotlight: Markan Yared - Class of 2026",
    image: mediaUrl("/images/elementary-students-event.jpg"),
    href: "/connect/news-stories/",
  },
  {
    title: "Alumni Spotlight: Sirak Berile - Class of 2014",
    image: mediaUrl("/images/family-sports-bench.jpg"),
    href: "/connect/news-stories/",
  },
  {
    title: "MHIS Alum Dr. Zakariya 'Zak' Palsha Appointed as Next Head of School",
    image: mediaUrl("/images/school-community-event.jpg"),
    href: "https://www.searchassociates.com/news-events/dr.-zakariya-zak-palsha-appointed-as-next-head-of-ics/",
    external: true,
  },
];

function AlumniNewsSection() {
  return (
    <ImageButtonPostGrid
      title="Alumni News and Happenings"
      titleId="alumni-news-title"
      items={alumniNews}
      moreHref="/connect/news-stories/"
    />
  );
}

type AlumniResourceCardProps = {
  readonly title: string;
  readonly description: ReactNode;
  readonly image: string;
  readonly tone: "red" | "yellow";
  readonly actionLabel: string;
  readonly actionHref: string;
  readonly external?: boolean;
  readonly imageAlt: string;
};

function AlumniResourceCard({
  title,
  description,
  image,
  tone,
  actionLabel,
  actionHref,
  external = false,
  imageAlt,
}: AlumniResourceCardProps) {
  return (
    <WideRibbonVideo
      title={title}
      description={
        <>
          {description}
          <ArrowLink href={actionHref} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
            {actionLabel}
          </ArrowLink>
        </>
      }
      image={{ source: image, alt: imageAlt }}
      tone={tone === "red" ? "brand" : "soft"}
    />
  );
}

type AlumniActionCard = {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly href: string;
};

const alumniActionCards: readonly AlumniActionCard[] = [
  {
    title: "MHIS Alumni Network",
    description: "Join the official",
    image: mediaUrl("/images/family-sports-bench.jpg"),
    href: "https://mhisalumni.com/home",
  },
  {
    title: "Providing Internships",
    description: "Support Alumni by",
    image: mediaUrl("/images/students-collaborative-learning.jpg"),
    href: "https://forms.gle/DWaQyXPjFwRJDzQo8",
  },
  {
    title: "MHIS Campus Visit",
    description: "Book an",
    image: mediaUrl("/images/mhis-campus-exterior.jpg"),
    href: "https://forms.gle/vj4iXZmq9zzkxZu49",
  },
];

function AlumniImageButtons({ items = alumniActionCards, className = "" }: { items?: readonly AlumniActionCard[]; className?: string }) {
  return (
    <section className={`alumni-image-buttons ${className}`.trim()} aria-label="Alumni links">
      {items.map((item) => (
        <ImageButton
          key={item.title}
          title={item.title}
          description={item.description}
          image={item.image}
          href={item.href}
          external
          className="alumni-image-buttons__card image-button--green"
        />
      ))}
    </section>
  );
}


const galleryImages = [
  "school-community-event.jpg",
  "family-sports-bench.jpg",
  "students-collaborative-learning.jpg",
  "mhis-campus-exterior.jpg",
  "elementary-students-event.jpg",
  "early-years-group-activity.jpg",
  "middle-school-students-group.jpg",
  "elementary-friends-event.jpg",
  "students-community-heart-activity.jpg",
  "field-day-student.png",
  "elementary-blocks-learning.jpg",
  "student-school-event-smile.jpg",
  "student-school-event-green-shirt.jpg",
  "elementary-student-play-area.jpg",
  "elementary-friends-play-area.jpg",
  "students-service-learning.jpg",
] as const;

function AlumniGallery() {
  return (
    <section className="alumni-gallery" aria-labelledby="alumni-gallery-title">
      <h2 id="alumni-gallery-title">Alumni Photo Gallery</h2>
      <div className="alumni-gallery__grid">
        {galleryImages.map((image, index) => (
          <a key={`${image}-${index}`} href={mediaUrl(`/images/${image}`)} className="alumni-gallery__item">
            <Image src={mediaUrl(`/images/${image}`)} alt="" fill sizes="(max-width: 599px) 50vw, (max-width: 899px) 33vw, 25vw" className="object-cover" />
          </a>
        ))}
      </div>
    </section>
  );
}

export function AlumniPageSections() {
  return (
    <div className="alumni-page-sections">
      <AlumniResourceCard
        title="We love our alumni!"
        description={<p>MHIS invites all former students, parents, and staff to be part of the MHIS/ACS Alumni Network. Once an Eagle, always an Eagle—stay connected.</p>}
        image={mediaUrl("/images/mhis-campus-exterior.jpg")}
        imageAlt="MHIS campus"
        tone="yellow"
        actionLabel="Sign up here"
        actionHref="https://mhisalumni.com/home"
        external
      />

      <AlumniImageButtons />

      <AlumniResourceCard
        title="Get in Touch to:"
        description={
          <ul>
            <li>Request support in hosting reunions</li>
            <li>Get information about alumni initiatives</li>
            <li>Access facilities with your MHIS Alumni ID</li>
            <li>Become an ambassador for your MHIS class</li>
            <li>Join our PTO Community Markets</li>
          </ul>
        }
        image={mediaUrl("/images/school-community-event.jpg")}
        imageAlt="MHIS community gathering"
        tone="yellow"
        actionLabel="info@mhischool.net"
        actionHref="mailto:info@mhischool.net"
      />

      <section className="alumni-policy" aria-label="Alumni policies and records requests">
        <ul>
          <li>This <a href="https://docs.google.com/document/d/1pRRNR2emFCLd7uP0oUJAvlyEbzWObOG52X_29hs9bJo/edit?tab=t.0#heading=h.bg1zi1y46onp" target="_blank" rel="noopener noreferrer">Campus Access Policy</a> outlines the procedures in place to ensure a safe, secure, and welcoming environment for all students, staff, and visitors.</li>
          <li><strong>Records Requests:</strong> If you are a former student and require school documents or transcripts, please fill the records request form <a href="https://forms.gle/f4dBHGeHUSpa63xA8" target="_blank" rel="noopener noreferrer">here</a>. The MHIS Registrar (info@mhischool.net) will follow up with you as soon as possible.</li>
        </ul>
      </section>

      <AlumniNewsSection />

      <AlumniResourceCard
        title="Alumni Newsletter"
        description={<p>The MHIS alumni community continues to grow and stay connected across the world. We are proud of our graduates and grateful for the lasting bond you share with the MHIS community.</p>}
        image={mediaUrl("/images/students-community-heart-activity.jpg")}
        imageAlt="MHIS alumni community"
        tone="yellow"
        actionLabel="Check out the Latest Issue"
        actionHref="#"
        external
      />

      <AlumniImageButtons
        className="alumni-social-buttons"
        items={[
          { title: "Alumni Facebook", description: "Connect with MHIS/ACS", image: mediaUrl("/images/school-community-event.jpg"), href: "https://www.facebook.com/groups/mhisalumni" },
          { title: "Linkedin", description: "Connect with MHIS on", image: mediaUrl("/images/students-collaborative-learning.jpg"), href: "https://www.linkedin.com/company/manaret-heliopolis-international-school/" },
        ]}
      />

      <AlumniGallery />
    </div>
  );
}
