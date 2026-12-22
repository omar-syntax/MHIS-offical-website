import { HomepageHero } from "@/components/sections/HomepageHero";
import { HomepageIntro } from "@/components/sections/HomepageIntro";
import { FactsAndFigures } from "@/components/sections/FactsAndFigures";
import { SchoolExperience } from "@/components/sections/SchoolExperience";
import { CampusSlideshow } from "@/components/sections/CampusSlideshow";
import { AthleticsActivities } from "@/components/sections/AthleticsActivities";
import { Testimonials } from "@/components/sections/Testimonials";
import { PartnersMarquee } from "@/components/sections/PartnersMarquee";
import { HomeSocialNews } from "@/components/sections/HomeSocialNews";

export default function HomePage() {
  return (
    <main id="main-content">
      <HomepageHero />
      <HomepageIntro />
      <FactsAndFigures />
      <SchoolExperience />
      <CampusSlideshow />
      <AthleticsActivities />
      <Testimonials />
      <PartnersMarquee />
      <HomeSocialNews />
    </main>
  );
}
