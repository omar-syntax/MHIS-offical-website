import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { ImageButton } from "@/components/ui/ImageButton";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const joinNavigation = siteNavigation.find((item) => item.href === "/join/");
const secondaryItems = joinNavigation?.children ?? [];
const joinSlides = [{ image: mediaUrl("/images/school-community-event.jpg"), alt: "The MHIS community together" }, { image: mediaUrl("/images/middle-school-students-group.jpg"), alt: "Students enjoying life at MHIS" }, { image: mediaUrl("/images/elementary-student-play-area.jpg"), alt: "Students playing outdoors" }, { image: mediaUrl("/images/elementary-friends-event.jpg"), alt: "Families and staff at an MHIS event" }] as const;
export function JoinPage() { return <PublishedPageMain path="/join/" className="join-page bg-surface text-ink"><ImageHeroSlideshow slides={joinSlides} ariaLabel="Join page image slideshow" /><SecondaryNavigation items={secondaryItems} label="Join section navigation" /><div className="join-page__body"><h1 className="join-page__title">Join</h1><section className="join-introduction"><p>MHIS is a welcoming IB school community in Cairo.</p><p>Whether you are applying for a student place or exploring work opportunities, we are glad you are here.</p></section><section className="join-cards" aria-label="Join MHIS"><ImageButton title="Admissions" href="/join/admissions/" image={mediaUrl("/images/early-years-group-activity.jpg")} variant="explore" className="image-button--green" /><ImageButton title="Careers" href="/join/careers/" image={mediaUrl("/images/elementary-friends-play-area.jpg")} variant="explore" className="image-button--green" /></section></div></PublishedPageMain>; }
