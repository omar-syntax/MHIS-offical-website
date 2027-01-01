import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { CalloutText } from "@/components/sections/CalloutText";
import { DiamondDivider } from "@/components/sections/DiamondDivider";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { TextContentSection } from "@/components/sections/TextContentSection";
import { TextIntroSection } from "@/components/sections/TextIntroSection";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];
const scholarshipHeroSlides = [{ image: mediaUrl("/images/students-community-heart-activity.jpg"), alt: "MHIS scholarship students" }] as const;

export function ScholarshipPage() {
  return (
    <PublishedPageMain path="/learn/scholarship/" className="bg-surface text-ink">
      <ImageHeroSlideshow
        slides={scholarshipHeroSlides}
        ariaLabel="Scholarship"
        showControls={false}
        showArrows={false}
        fullViewport={false}
      />
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />
      <BreadcrumbNavigation items={[{ label: "Learn", href: "/learn/" }, { label: "Scholarship" }]} />

      <div className="pb-16">
        <div className="mx-auto w-[min(1180px,90%)]">
          <div className="mx-auto max-w-[1080px]">
            <TextIntroSection ariaLabel="Scholarship introduction" align="left" maxWidth="full" className="mt-[65px] max-[500px]:mt-10">
              <p>MHIS provides merit scholarships each year to four local Egyptian students entering Grade 9. The merit scholarship is need-blind and based on merit.</p>
            </TextIntroSection>
          </div>
        </div>

        <div className="mx-auto mb-[110px] mt-10 w-[min(1180px,90%)] text-ink max-[500px]:mb-20">
          <div className="mx-auto max-w-[1080px]">
            <TextContentSection
              title="Scholarship Program History"
              id="scholarship-history-title"
              contentClassName="[&>p]:mb-6 [&>p:last-child]:mb-0"
            >
              <p>Since the school&apos;s beginning, there has been a commitment to social responsibility and giving back to our Egyptian community. That is why, since 2016, MHIS has had an ambitious and robust local merit scholarship program, inviting high academic aptitude and high achieving Egyptian students to attend MHIS. Early on, MHIS provided full-tuition scholarships to qualified students across all grade levels for the length of their time at MHIS.</p>

              <p><CalloutText tone="inverse">Through the years, we have seen more than 200 scholarship students pass through MHIS doors and carry on their learning to achieve success in university and their careers.</CalloutText></p>

              <p>While our program has evolved over the last 50 years, our philosophy and commitment to provide educational opportunities to our local community has not.</p>
            </TextContentSection>

            <DiamondDivider />

            <TextContentSection
              title="Scholarship Program Today"
              id="scholarship-today-title"
              contentClassName="[&>p]:mb-6 [&>p:last-child]:mb-0"
            >
              <p>MHIS grants four scholarships each year to high-achieving Grade 9 students from schools throughout Nasr City, Cairo. Each scholarship covers full-tuition for four years, enrolling each scholarship recipient into MHIS throughout High School.</p>

              <p>The selection process begins with applications from the top students at public and private schools around the city. Applicants must be nominated by their school and cannot apply independently. Applicants take a three-hour exam in English, mathematics, and cognitive ability.</p>

              <p><CalloutText>Each year, we have a total of 16 scholarship students in Grades 9, 10, 11 and 12.</CalloutText></p>

              <p>Our scholarship students demonstrate a high level of participation and service to the school and community. MHIS has been successful in facilitating internships with national and multinational institutions in the sectors of health, aviation, business, finance, technology, the arts, and beyond.</p>
            </TextContentSection>
          </div>
        </div>
      </div>
    </PublishedPageMain>
  );
}
