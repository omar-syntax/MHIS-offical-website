import Link from "next/link";
import type { ReactNode } from "react";

import { DiamondButton } from "@/components/ui/DiamondButton";

export function TripsIntro() {
  return (
    <section className="trips-intro" aria-labelledby="trips-learning-title">
      <p aria-hidden="true">&nbsp;</p>
      <h2 id="trips-learning-title">Learning Beyond the Classroom</h2>
      <p>
        At MHIS, learning extends into the real world through a variety of unique trips designed to enrich students&apos; academic, personal, and social development. These experiences offer invaluable and memorable opportunities for students to apply their learning in diverse environments, increase their awareness of and interaction with the communities around them, strengthen their connections, and foster intellectual growth. Each trip is carefully tied to curricular objectives, ensuring that the lessons learned on these adventures complement and expand upon classroom learning, while nurturing essential life skills such as collaboration, adaptability, and global awareness.
      </p>
      <p className="trips-intro__rule" aria-hidden="true">
        <span className="horizontal-rule-red">&nbsp;</span>
      </p>
    </section>
  );
}

export function TripsProgramContent() {
  return (
    <section className="trips-program-content" aria-labelledby="trips-program-title">
      <h2 id="trips-program-title" className="sr-only">Trips and travel programs</h2>
      <h3>Week Without Walls</h3>
      <p>
        Beginning in Grade 4, Week Without Walls is one of the most eagerly anticipated programs at MHIS. This program provides students with the chance to explore Egypt&apos;s rich cultural heritage while engaging in meaningful service learning activities. Whether they are working with local communities, learning traditional crafts, or visiting historical sites, students gain a deeper understanding of the country they call home. These experiences also strengthen bonds between peers, as students work together in unfamiliar settings, promoting teamwork and mutual support.
      </p>
      <h3>Unique Class Excursions</h3>
      <p>
        MHIS also offers specialized trips tailored to specific classes and interests. For example, photography students may embark on trips to wildlife areas, capturing Egypt&apos;s unique natural beauty through their lenses. Marine biology enthusiasts might travel as far as Oman, where they can study marine ecosystems up close, conducting hands-on research in coastal waters. Service learning and global issues trips provide students with opportunities to engage in projects and collaborative workshops that address real-world challenges, further developing their sense of responsibility and leadership. Theater students may even have the chance to participate in workshops or performances in London&apos;s vibrant theater scene, or closer to home in local Egyptian venues.
      </p>
      <h3>Extracurricular Trips</h3>
      <p>
        For older students, trips are often tied to ISSEA (International Schools of Southern and Eastern Africa) events, where students travel across the continent to compete in sports, participate in academic and technological competition, or showcase their talents in arts festivals. These competitive and collaborative events provide a platform for students to meet peers from different countries, hone their skills in high-pressure environments, and experience the excitement of international teamwork. Model United Nations (MUN) conferences take students to global forums, allowing them to engage in diplomacy, debate, and negotiation while representing different countries in simulated UN assemblies.
      </p>
    </section>
  );
}

type RecentTripPost = {
  readonly id: string;
  readonly title: string;
  readonly href: string;
  readonly slug: string;
  readonly opensIn: "popup" | "linked_url";
  readonly external?: boolean;
};

const recentTrips: readonly RecentTripPost[] = [
  {
    id: "1506",
    title: "Watch ISSEA Live! MHIS Learners Volleyball, Track and Arts in Action!",
    href: "/connect/news-stories/",
    slug: "news-stories/post/watch-issea-live-eagles-volleyball-track-and-arts-in-action",
    opensIn: "popup",
  },
  {
    id: "1409",
    title: "Student Voices: Inside ISEEA Season Three",
    href: "https://pulse-echo-builder.lovable.app/weekly-feature/issea-season-three",
    slug: "news-stories/post/asa-student-stories",
    opensIn: "linked_url",
    external: true,
  },
  {
    id: "1345",
    title: "Learning through Experience: Photos from High School Trip to Kenya",
    href: "https://public.mhis-portal.com/slideshow/dXNlcnwxMjQyMjc1/d714fb01f5b246b8ec856405e64ba7936fad0bcb?identifier=addis&gallery=true&view=slideshow&autoplay=true&delay=5000&loop=true&mute=true&fullscreen=true&play_button=true&show_title=true",
    slug: "news-stories/post/learning-through-experience-photos-from-high-school-trip-to-kenya",
    opensIn: "linked_url",
    external: true,
  },
  {
    id: "1339",
    title: "Reflection to Responsibility: Students Dig Deep at Global Service Summit",
    href: "/connect/news-stories/",
    slug: "news-stories/post/reflection-to-responsibility-students-dig-deep-at-global-service-summit",
    opensIn: "popup",
  },
  {
    id: "1269",
    title: "MHIS Learners Teams Win ISSEA Spirit Awards, Trophies, Connections",
    href: "/connect/news-stories/",
    slug: "news-stories/post/eagles-teams-win-issea-spirit-awards-trophies-connections",
    opensIn: "popup",
  },
];

function PostLink({
  post,
  children,
  className,
}: {
  readonly post: RecentTripPost;
  readonly children: ReactNode;
  readonly className?: string;
}) {
  const props = {
    className,
    "data-slug": post.slug,
    "data-opens-in": post.opensIn,
    href: post.href,
  };

  return post.external ? (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link {...props}>{children}</Link>
  );
}

export function RecentTrips() {
  return (
    <section
      className="fsElement fsPostElement fsList image-button-posts fsThumbnailOriginal fsThumbnailLarge fsItemCount_5 trips-recent-posts"
      aria-labelledby="recent-trips-title"
      data-use-new="true"
      data-board-id="2"
      data-overwrite-title=""
    >
      <header>
        <h2 className="fsElementTitle" id="recent-trips-title">Recent Trips &amp; Travel</h2>
      </header>
      <div className="fsElementContent">
        <div className="fsListItems">
          {recentTrips.map((post) => (
            <article
              key={post.id}
              className="fsStyleAutoclear fsBoard-2 fsTag-75 fsTag-81 fsTag-83"
              data-post-id={post.id}
              data-authenticated-comments="true"
              aria-labelledby={`fsArticle_20084_${post.id}`}
            >
              <div className="fsTitle" id={`fsArticle_20084_${post.id}`}>
                <PostLink post={post}>
                  {post.title}
                  {post.external ? <span className="fsStyleSROnly"> (opens in new window/tab)</span> : null}
                </PostLink>
              </div>
            </article>
          ))}
        </div>
        <Link href="/connect/news-stories/" className="fsLoadMoreButton fsStyleDefaultButton">
          More News
        </Link>
      </div>
    </section>
  );
}

const tripActions = [
  { href: "/join/admissions/", label: "Admissions", variant: "yellow" as const },
  { href: "/join/careers/", label: "Careers", variant: "green" as const },
  { href: "/explore/our-school/", label: "Our School", variant: "yellow" as const },
];

export function TripsActions() {
  return (
    <section className="trips-actions" aria-label="Explore MHIS">
      {tripActions.map((action) => (
        <DiamondButton key={action.label} href={action.href} variant={action.variant}>
          {action.label}
        </DiamondButton>
      ))}
    </section>
  );
}
