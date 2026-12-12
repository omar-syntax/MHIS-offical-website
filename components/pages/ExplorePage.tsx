"use client";

import Image from "next/image";
import Link from "next/link";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { BreadcrumbNavigation, type BreadcrumbItem } from "@/components/layout/BreadcrumbNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { ContentDivider, ContentQuote, StandardParagraph } from "@/components/sections/ContentBlocks";
import { siteNavigation, type NavigationItem } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

export type ExploreSlide = {
  readonly image: string;
  readonly alt: string;
};

export type ExploreFact = {
  readonly title: string;
  readonly description: string;
  readonly icon: "backpack" | "teacher" | "graduation" | "school";
  readonly image?: string;
  readonly surface: "image" | "green" | "yellow";
  readonly href?: string;
};

export type ExplorePageContent = {
  readonly slides: readonly ExploreSlide[];
  readonly secondaryItems: readonly NavigationItem[];
  readonly breadcrumbItems: readonly BreadcrumbItem[];
  readonly welcomeLead: string;
  readonly welcomeQuote: {
    readonly text: string;
    readonly attribution: string;
  };
  readonly facts: readonly ExploreFact[];
  readonly leadershipQuote: {
    readonly text: string;
    readonly attribution: string;
    readonly role: string;
  };
};

export const defaultExplorePageContent: ExplorePageContent = {
  slides: [
    { image: mediaUrl("/images/elementary-ball-pit-play.jpg"), alt: "Students learning together" },
    { image: mediaUrl("/images/elementary-building-blocks.jpg"), alt: "Students exploring a creative activity" },
    { image: mediaUrl("/images/family-sports-bench.jpg"), alt: "Students creating art" },
    { image: mediaUrl("/images/student-school-event-smile.jpg"), alt: "Students enjoying the school grounds" },
    { image: mediaUrl("/images/student-school-event-green-shirt.jpg"), alt: "The MHIS campus garden" },
    { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "MHIS campus facilities" },
  ],
  secondaryItems: siteNavigation.find((item) => item.href === "/explore/")?.children ?? [],
  breadcrumbItems: [{ label: "Explore" }],
  welcomeLead:
    "Welcome to the Manaret Heliopolis International School where we aim to develop nurturing, caring young people who help to create a better and more peaceful world through intercultural understanding and respect.",
  welcomeQuote: {
    text: "MHIS is really a model learning environment.",
    attribution: "Global Educational Leader",
  },
  facts: [
    {
      title: "Students",
      description: "From 47 Countries",
      icon: "backpack",
      image: mediaUrl("/images/early-years-group-activity.jpg"),
      surface: "image",
      href: "/",
    },
    {
      title: "Dedicated Educators",
      description: "With Student-Centred Learning",
      icon: "teacher",
      surface: "green",
    },
    {
      title: "Graduating Students",
      description: "With 43 IB Diploma Candidates",
      icon: "graduation",
      image: mediaUrl("/images/elementary-friends-event.jpg"),
      surface: "image",
    },
    {
      title: "Student",
      description: "Per class on average",
      icon: "school",
      surface: "yellow",
    },
  ],
  leadershipQuote: {
    text:
      "At MHIS, we are committed to future-focused learning for our students, teachers, and parents, as well as our local and global communities. Alongside MHIS families, we are engaged in continuous reflection and learning to ensure our teaching practices allow us to offer the impactful, innovative, and personalized experiences we know our students need to achieve success now and in their future beyond the classroom.",
    attribution: "MHIS Leadership",
    role: "Head of School",
  },
};


function ExploreFactIcon({ icon }: { icon: ExploreFact["icon"] }) {
  const props = { className: "h-[46px] w-[46px] fill-none stroke-current stroke-[1.7]", viewBox: "0 0 48 48", "aria-hidden": true } as const;

  if (icon === "backpack") {
    return <svg {...props}><path d="M13 18h22v25H13zM17 18v-4a7 7 0 0 1 14 0v4M9 25h30M18 32h12M18 38h12" /></svg>;
  }

  if (icon === "teacher") {
    return <svg {...props}><circle cx="24" cy="14" r="5" /><path d="M13 40c1-9 5-14 11-14s10 5 11 14M8 24h32M12 20v8M36 20v8" /></svg>;
  }

  if (icon === "graduation") {
    return <svg {...props}><path d="m7 19 17-9 17 9-17 9-17-9ZM13 24v10c7 5 15 5 22 0V24M41 20v12" /></svg>;
  }

  return <svg {...props}><path d="m7 20 17-9 17 9-17 9-17-9ZM12 24v10h24V24M18 34v6h12v-6M41 21v11" /></svg>;
}


function ExploreFactCard({ fact }: { fact: ExploreFact }) {
  const isImage = Boolean(fact.image);
  const surfaceClass = fact.surface === "green" ? "bg-brand" : fact.surface === "yellow" ? "bg-brand-soft" : "bg-brand";
  const content = (
    <>
      <div className={`absolute inset-0 overflow-hidden shadow-overlay transition-[background-color] duration-[600ms] ease-[cubic-bezier(0,1.6,1,1)] ${surfaceClass}`}>
        {fact.image ? <Image src={fact.image} alt="" fill sizes="(min-width: 1000px) 25vw, 50vw" className="object-cover object-center transition-transform duration-[600ms] ease-out group-hover:scale-[1.14] group-focus-within:scale-[1.14]" /> : null}
        {fact.image ? <span className="absolute inset-0 bg-ink opacity-[0.49] transition-opacity duration-[600ms] group-hover:opacity-[0.68] group-focus-within:opacity-[0.68]" /> : null}
      </div>
      <div className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center">
        <div className={`flex h-[180px] w-[170px] flex-col items-center justify-center text-center ${isImage ? "!text-on-brand" : "text-ink"}`}>
          <span className="mb-[22px] grid h-[46px] w-[46px] place-items-center"><ExploreFactIcon icon={fact.icon} /></span>
          <h2 className={`m-0 font-ui text-2xl font-extrabold uppercase leading-[23px] ${isImage ? "!text-on-brand" : "text-ink"}`}>{fact.title}</h2>
          <p className={`m-0 mt-2 max-h-0 overflow-hidden font-ui text-sm font-medium leading-5 opacity-0 transition-[max-height,opacity] duration-[400ms] ease-out group-hover:max-h-[180px] group-hover:opacity-100 group-focus-within:max-h-[180px] group-focus-within:opacity-100 ${isImage ? "!text-on-brand" : "text-ink"}`}>{fact.description}</p>
        </div>
      </div>
    </>
  );

  return (
    <article className="group relative z-[1] aspect-square min-w-0 w-full transition-[z-index] duration-300 hover:z-[100] focus-within:z-[100]">
      {fact.href ? <Link className="absolute inset-0 block text-inherit no-underline outline-none focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-4" href={fact.href} aria-label={fact.title}>{content}</Link> : <button className="absolute inset-0 block w-full border-0 bg-transparent p-0 text-inherit outline-none focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-4" type="button" aria-label={fact.title}>{content}</button>}
    </article>
  );
}

export function ExplorePage({ content = defaultExplorePageContent }: { readonly content?: ExplorePageContent }) {
  const isSubpage = content.breadcrumbItems.length >= 2;
  const pageTitle = content.breadcrumbItems[content.breadcrumbItems.length - 1]?.label ?? "Explore";

  return (
    <main id="main-content" className="bg-brand-wash text-ink">
      <ImageHeroSlideshow slides={content.slides} ariaLabel="Explore image slideshow" />
      <SecondaryNavigation items={content.secondaryItems} />
      {isSubpage ? <BreadcrumbNavigation items={content.breadcrumbItems} /> : null}

      <section className="content-section mx-auto max-w-[1180px] px-5 pb-0 pt-[43px] min-[500px]:pt-[60px]" aria-labelledby="explore-welcome-title">
        <h1 id="explore-welcome-title" className={`page-title ${isSubpage ? "hidden" : ""}`}>{pageTitle}</h1>
        <StandardParagraph>{content.welcomeLead}</StandardParagraph>
        <ContentQuote attribution={content.welcomeQuote.attribution}>{content.welcomeQuote.text}</ContentQuote>
      </section>

      <div className="mx-auto max-w-[1180px] px-5"><ContentDivider /></div>

      <section className="mx-auto max-w-[1180px] px-5 py-5" aria-label="MHIS facts and figures">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[1000px]:grid-cols-4">
          {content.facts.map((fact, index) => <ExploreFactCard key={`${fact.title}-${index}`} fact={fact} />)}
        </div>
      </section>

      <div className="mx-auto max-w-[1180px] px-5"><ContentDivider className="mt-5" /></div>

      <section className="mx-auto max-w-[1180px] px-5 pb-[45px] pt-0 min-[500px]:pb-[70px]" aria-label="MHIS leadership statement">
        <ContentQuote attribution={content.leadershipQuote.attribution} role={content.leadershipQuote.role} className="max-w-[900px]">
          {content.leadershipQuote.text}
        </ContentQuote>
      </section>
    </main>
  );
}
