import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ArticleCardCarousel, type ArticleCardCarouselItem } from "@/components/sections/ArticleCardCarousel";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { ImageNavigationGrid } from "@/components/sections/ImageNavigationGrid";
import { IntroCardGridSection } from "@/components/sections/IntroCardGridSection";
import { RelatedLinksGrid } from "@/components/sections/RelatedLinksGrid";
import { TextIntroSection } from "@/components/sections/TextIntroSection";
import { TwoColumnContentSection } from "@/components/sections/TwoColumnContentSection";
import { PartnerLogoStrip, type LogoStripItem } from "@/components/ui/PartnerLogoStrip";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];

const learnSlides = [
  { image: mediaUrl("/images/school-community-event.jpg"), alt: "Students learning together at MHIS" },
  { image: mediaUrl("/images/middle-school-students-group.jpg"), alt: "Students participating in school life" },
  { image: mediaUrl("/images/elementary-student-play-area.jpg"), alt: "Elementary students learning through play" },
  { image: mediaUrl("/images/elementary-friends-event.jpg"), alt: "Students exploring a school activity" },
] as const;

const schoolPathways = [
  { title: "Elementary School", href: "/learn/elementary/", image: mediaUrl("/images/elementary-students-event.jpg"), alt: "Elementary students learning together" },
  { title: "Middle School", href: "/learn/middle-school/", image: mediaUrl("/images/middle-school-students-group.jpg"), alt: "Middle school students learning together" },
  { title: "High School", href: "/learn/high-school/", image: mediaUrl("/images/pyp8-graduates-group-0986.jpg"), alt: "High school graduates celebrating together" },
] as const;

const parentPartnerships = [
  { title: "Parent Education Sessions", image: mediaUrl("/images/elementary-students-play-area.jpg"), description: "Learn about the curriculum, teaching methods, and how to support your child's learning at home." },
  { title: "Student & Parent Ambassadors", image: mediaUrl("/images/elementary-student-inflatable-play.jpg"), description: "Our parent and student ambassadors help welcome new families and support special events." },
  { title: "Workshops and Events", image: mediaUrl("/images/students-community-heart-activity.jpg"), description: "Participate in a variety of workshops hosted by the school, our Parent-Teacher Organization (PTO), or in collaboration, covering topics such as wellness, arts and crafts, fitness, cooking, and more." },
  { title: "Conferences", image: mediaUrl("/images/elementary-student-play-area-2.jpg"), description: "Parent-Student-Teacher Conferences allow collaboration with teachers and your child to set goals and celebrate learning." },
] as const;

const parentEngagements: readonly ArticleCardCarouselItem[] = [
  { title: "Celebrating Multilingualism at MHIS", date: "2025-09-16", image: mediaUrl("/images/school-community-event.jpg"), href: "/connect/news-stories/" },
  { title: "MHIS Counselors on Navigating Transitions in Times of Uncertainty", date: "2025-05-13", image: mediaUrl("/images/middle-school-students-group.jpg"), href: "/connect/news-stories/" },
  { title: "Egyptian Studies Trip Brings Classroom Learning to Life", date: "2025-04-01", image: mediaUrl("/images/elementary-student-play-area.jpg"), href: "/connect/news-stories/" },
  { title: "MHIS Deepens Commitment to Community Wellbeing", date: "2024-09-25", image: mediaUrl("/images/elementary-friends-event.jpg"), href: "/connect/news-stories/" },
  { title: "MHIS Counselors Offer Community Support during Transition Times", date: "2024-06-04", image: mediaUrl("/images/elementary-student-play-area-2.jpg"), href: "/connect/news-stories/" },
  { title: "MHIS Parents Get Up-close Look at Innovations in Elementary Education", date: "2024-04-18", image: mediaUrl("/images/elementary-students-event.jpg"), href: "/connect/news-stories/" },
  { title: "How MHIS Creates a Strong Relationship with Families", date: "2024-02-08", image: mediaUrl("/images/elementary-student-play-area-3.jpg"), href: "/connect/news-stories/" },
];

const professionalLearning = [
  { title: "IB Cluster Conference", image: mediaUrl("/images/elementary-students-event.jpg"), description: "An annual conference providing training and collaboration opportunities for educators within the IB community." },
  { title: "ASIA PLI on School Advancement", image: mediaUrl("/images/elementary-student-play-area-3.jpg"), description: "A conference bringing together educational leaders to explore best practices and innovations in school development." },
  { title: "Expert Visitors", image: mediaUrl("/images/field-day-student.png"), description: "Expert visitors provide valuable insights and professional learning for MHIS staff." },
] as const;

const accreditationPartners: readonly LogoStripItem[] = [
  { alt: "International Baccalaureate", href: "https://www.ibo.org/about-the-ib", src: mediaUrl("/images/ib-world-school-logo.png"), width: 220, height: 90 },
  { alt: "Council of International Schools", href: "https://www.cois.org/", src: mediaUrl("/images/accreditations/cis.png"), width: 120, height: 90 },
  { alt: "Middle States Association", href: "https://msa-cess.org/", src: mediaUrl("/images/accreditations/msa.png"), width: 120, height: 90 },
  { alt: "Association of International Schools in Africa", href: "https://www.aisa.or.ke/", src: mediaUrl("/images/accreditations/aisa.png"), width: 120, height: 90 },
  { alt: "SENIA International", href: "https://www.senia-international.org/", src: mediaUrl("/images/accreditations/senia.png"), width: 120, height: 90 },
];

export function LearnPage() {
  return (
    <main id="main-content" className="overflow-hidden bg-surface text-ink">
      <ImageHeroSlideshow slides={learnSlides} ariaLabel="Learn image slideshow" />
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />

      <div className="mx-auto w-[min(calc(100%-40px),1180px)] pb-20 pt-12 min-[500px]:pt-16">
        <h1 className="page-title mb-8 max-w-none text-[clamp(2.625rem,6vw,4.375rem)] leading-[1.05]">Learn</h1>
        <TextIntroSection ariaLabel="Learn introduction" className="mt-14">
          <p>At MHIS, learning is at the heart of everything we do. We are dedicated to creating an innovative and dynamic environment where students thrive, educators grow, and parents engage as vital partners in the educational journey. MHIS is more than just a school. It is a community committed to lifelong learning and a global hub for professional learning.</p>
        </TextIntroSection>
        <ImageNavigationGrid items={schoolPathways} ariaLabel="School levels" />

        <TwoColumnContentSection
          title="Innovative, Globally Recognized Student Learning"
          id="learning-overview-title"
          divider
          className="mt-20"
          left={<><p>MHIS is a place where student learning is personalized, flexible, and connected to the real world. Our curriculum emphasizes inquiry-based learning, critical thinking, global citizenship, and the development of skills needed for the future.</p><p className="text-xl font-bold leading-[1.45]">Students are encouraged to explore their passions, engage deeply with their studies, and take ownership of their learning.</p><p>With access to state-of-the-art facilities, diverse extracurricular activities, and a supportive community, students at MHIS are empowered to excel academically and beyond.</p></>}
          right={<><p>MHIS is proud to be an International Baccalaureate World School, where students from Early Years 3 to Grade 12 have access to inquiry-based, connected, real-world experiences that support their success in the future.</p><p>MHIS offers the Primary Years Programme and Diploma Programme and is a candidate school pursuing authorization in the Middle Years Programme and Career-related Programme.</p></>}
        />

        <TwoColumnContentSection
          title="Accreditations & Authorizations"
          id="accreditations-title"
          left={<><p>MHIS holds several prestigious accreditations, certifications, and memberships that reflect its commitment to high standards in international education. The school is fully accredited by the Council of International Schools and the Middle States Association.</p><p className="text-xl font-bold leading-[1.45]">MHIS is recognized as a global hub for student and adult learning, hosting local and international workshops for educators, students, and parents.</p><p>MHIS is also a member of the Association of International Schools in Africa and the Special Education Network and Inclusion Association.</p></>}
          right={<nav aria-label="Accreditation partners" className="max-w-[320px]"><PartnerLogoStrip items={accreditationPartners} /></nav>}
        />

        <IntroCardGridSection
          title="Partnership with Parents"
          id="parent-partnership-title"
          intro={<p>We believe that a strong partnership between the school and parents enhances the student experience and contributes to their overall success. MHIS offers numerous opportunities for parents to engage in the learning process, including:</p>}
          items={parentPartnerships}
          columns="four"
        />
        <ArticleCardCarousel title="Recent Parent Learning Engagements" id="parent-engagements-title" items={parentEngagements} />
        <IntroCardGridSection
          title="Professional Learning Hub"
          id="professional-learning-title"
          intro={<p>MHIS serves as a regional and global center for professional development, attracting educators and experts from around the world. We host professional learning opportunities that support our mission to be a leader in education.</p>}
          items={professionalLearning}
          columns="three"
          className="mt-20"
          outro={<p>We are dedicated to fostering a community of learners—students, parents, and educators alike—who are committed to continuous growth and collaboration. At MHIS, learning is a shared journey that extends beyond the classroom.</p>}
        />
        <RelatedLinksGrid
          ariaLabel="Learn actions"
          className="mt-14 pb-2"
          items={[
            { href: "/join/admissions/", label: "Admissions", variant: "yellow" },
            { href: "/join/careers/", label: "Careers", variant: "green" },
            { href: "/explore/our-school/", label: "Our School", variant: "yellow" },
          ]}
        />
      </div>
    </main>
  );
}
