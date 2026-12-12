import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { ImageButton } from "@/components/ui/ImageButton";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const joinNavigation = siteNavigation.find((item) => item.href === "/join/");
const secondaryItems = joinNavigation?.children ?? [];

const joinSlides = [
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "The MHIS community together" },
  { image: mediaUrl("/images/middle-school-students-group.jpg"), alt: "Students enjoying life at MHIS" },
  { image: mediaUrl("/images/elementary-student-play-area.jpg"), alt: "Students playing outdoors" },
  { image: mediaUrl("/images/elementary-friends-event.jpg"), alt: "Families and staff at an MHIS event" },
] as const;

export function JoinPage() {
  return (
    <main id="main-content" className="join-page bg-surface text-ink">
      <ImageHeroSlideshow slides={joinSlides} ariaLabel="Join page image slideshow" />
      <SecondaryNavigation items={secondaryItems} label="Join section navigation" />

      <div className="join-page__body">
        <h1 className="join-page__title">Join</h1>

        <section className="join-introduction">
          <p>MHIS is a diverse, welcoming community. Our students, parents, teachers and staff all contribute to making MHIS more than just a school. It is our Home Away From Home!</p>
          <p>Whether you are a new student, family, or employee coming to MHIS, we are thrilled to welcome you to our community!</p>
        </section>

        <section className="join-cards" aria-label="Join MHIS">
          <ImageButton
            title="Admissions"
            href="/join/admissions/"
            image={mediaUrl("/images/early-years-group-activity.jpg")}
            variant="explore"
            className="image-button--green"
          />
          <ImageButton
            title="Careers"
            href="/join/careers/"
            image={mediaUrl("/images/elementary-friends-play-area.jpg")}
            variant="explore"
            className="image-button--green"
          />
        </section>

        <section className="join-video" aria-label="Recruitment video">
          <video controls preload="metadata">
            <source src="https://resources.finalsite.net/videos/t_video_mp4_480/v1700828380/icsaddiseduet/dktl20ixipdur1dkol7k/ThisisYourFuture_Recruitment23.mp4" type="video/mp4" />
            Your browser does not support the video element.
          </video>
        </section>
      </div>
    </main>
  );
}
