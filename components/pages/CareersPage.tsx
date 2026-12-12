import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { AccordionSection, type AccordionSectionItem } from "@/components/sections/AccordionSection";
import { DiamondCardCarousel, type DiamondCardCarouselItem } from "@/components/sections/DiamondCardCarousel";
import { CascadingMediaCarousel, type CascadingMediaItem } from "@/components/sections/CascadingMediaCarousel";
import { FullBleedImageBanner } from "@/components/sections/FullBleedImageBanner";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { RelatedLinksGrid } from "@/components/sections/RelatedLinksGrid";
import { TextIntroSection } from "@/components/sections/TextIntroSection";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const joinNavigation = siteNavigation.find((item) => item.href === "/join/");
const secondaryItems = joinNavigation?.children ?? [];

const careersSlides = [
  { image: mediaUrl("/images/school-community-event.jpg"), video: mediaUrl("/videos/mhis-video.mp4"), alt: "The MHIS community at school" },
  { image: mediaUrl("/images/students-collaborative-learning.jpg"), alt: "Students learning together at MHIS" },
  { image: mediaUrl("/images/middle-school-students-group.jpg"), alt: "Students building community at MHIS" },
  { image: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "The MHIS campus" },
] as const;

const benefitItems: readonly DiamondCardCarouselItem[] = [
  { title: "$2200", description: "Annual professional learning allowance", tone: "bg-brand-soft", icon: "money", image: mediaUrl("/images/early-years-group-activity.jpg"), href: "/" },
  { title: "Housing Provided", description: "Free housing for foreign hire employees", tone: "bg-brand", icon: "city" },
  { title: "International Health Insurance", description: "coverage for employees & dependents", tone: "bg-brand-soft", icon: "health", image: mediaUrl("/images/elementary-friends-play-area.jpg"), href: "/" },
  { title: "High Savings Potential", description: "Internationally competative salary and benefits package.", tone: "bg-brand-soft", icon: "savings" },
  { title: "Free Tuition", description: "for dependents", tone: "bg-brand", icon: "school", image: mediaUrl("/images/student-ice-cream-event.jpg") },
  { title: "Annual Flight Allowance", description: "to home-of-record for employee and dependents", tone: "bg-brand", icon: "flight" },
];

const facultyItems: readonly CascadingMediaItem[] = [
  { id: "mcevoy-edwards", image: mediaUrl("/images/grade-eight-graduate-female.jpg"), label: "McEvoy & Edwards", description: "Faculty Voice" },
  { id: "williams-family", image: mediaUrl("/images/grade-eight-graduate-male.jpg"), label: "Williams Family", description: "Faculty Voice" },
  { id: "sloane", image: mediaUrl("/images/students-collaborative-learning.jpg"), label: "Sloane", description: "Faculty Voice" },
  { id: "charlotte", image: mediaUrl("/images/elementary-friends-event.jpg"), label: "Charlotte", description: "Faculty Voice" },
  { id: "rob-chantelle", image: mediaUrl("/images/family-sports-bench.jpg"), label: "Rob & Chantelle", description: "Faculty Voice" },
  { id: "alessandra-simon", image: mediaUrl("/images/student-school-event-smile.jpg"), label: "Alessandra & Simon", description: "Faculty Voice" },
  { id: "alexandra", image: mediaUrl("/images/middle-school-students-group.jpg"), label: "Alexandra", description: "Faculty Voice" },
  { id: "minerve", image: mediaUrl("/images/pyp8-graduate-0519.jpg"), label: "Minerve", description: "Faculty Voice" },
];

const recruitmentItems: readonly AccordionSectionItem[] = [
  {
    id: "recruitment-positions",
    title: "Teaching Assistant, Support Staff, Substitute Teacher Positions",
    content: <p>MHIS employs a continuous recruitment model to fill teaching assistant, support staff and temporary substitute teaching positions. Individuals interested in employment at MHIS should contact <a href="mailto:info@mhischool.net">info@mhischool.net</a> for information and for the application process.</p>,
  },
];

const careersInformationItems: readonly AccordionSectionItem[] = [
  {
    id: "employee-profile",
    title: "What We Look For in an Employee",
    content: (
      <>
        <p>At MHIS, we value the following attributes:</p>
        <ul>
          <li>A subject-area degree and/or educational master&apos;s degree, or interest in pursuing further education.</li>
          <li>IB Diploma experience for specified high-school positions.</li>
          <li>Inquiry-based, constructivist, collaborative teaching.</li>
          <li>Integration of technology into the curriculum.</li>
          <li>Ability to differentiate for diverse learning needs.</li>
          <li>Experience with standards-based curriculum mapping.</li>
        </ul>
        <p>All applicants must provide evidence of the following requirements:</p>
        <ul>
          <li>Teaching license or certification.</li>
          <li>A minimum of three years of full-time classroom teaching, preferably three to five years of international teaching experience.</li>
          <li>BA, BSc, or equivalent university degree.</li>
        </ul>
      </>
    ),
  },
  {
    id: "benefits",
    title: "What We Offer",
    content: (
      <>
        <p>We offer internationally recruited faculty a comprehensive benefits package.</p>
        <ul>
          <li>Worldwide medical, wellness, dental, and vision coverage.</li>
          <li>Group life and disability insurance.</li>
          <li>Furnished housing.</li>
          <li>Annual home-leave airfare allowance.</li>
          <li>Tuition for approved school-aged children.</li>
          <li>Retirement contribution.</li>
          <li>Professional development allowance.</li>
          <li>Shipping and settling-in allowance.</li>
        </ul>
      </>
    ),
  },
  {
    id: "safe-recruitment",
    title: "Child Protection – Safe Recruitment Practices",
    content: (
      <>
        <p>At MHIS, keeping children safe is everyone&apos;s responsibility. The school is committed to ensuring that appropriate plans and measures protect students at all times.</p>
        <p>All potential employees undergo rigorous child-protection vetting. Confidential references are requested for every new hire. Employees must validate their qualifications, participate in annual child protection training, and sign the Code of Conduct.</p>
        <p>Please review our <a href="/explore/safeguarding/" target="_blank" rel="noopener noreferrer">Child Protection and Safeguarding Information</a>.</p>
      </>
    ),
  },
  {
    id: "living-in-cairo",
    title: "Living in Cairo",
    content: (
      <>
        <p>Egypt is a dynamic and fast-growing country with a fascinating culture, good food, and excellent travel opportunities. MHIS is located in the Old Airport neighborhood of Nasr City, Cairo.</p>
        <p>You can learn more about the local community <a href="/experience/host-country/" target="_blank" rel="noopener noreferrer">here</a>.</p>
      </>
    ),
  },
  {
    id: "recruiting-scams",
    title: "Recruiting Scams",
    content: (
      <>
        <p>Unfortunately, recruiting scams exist.</p>
        <p>Fraudulent groups may impersonate reputable schools and request money for visas, interviews, application fees, plane tickets, or other recruitment costs. MHIS will never ask an applicant for money or fees.</p>
        <p>Do not send money or banking information to a school or recruiter without independently verifying the organization.</p>
      </>
    ),
  },
];

const relatedLinks = [
  { href: "/experience/our-campus/", label: "Our Campus", variant: "yellow" },
  { href: "/explore/ics-way/", label: "Mission & Vision", variant: "green" },
  { href: "/explore/our-school/", label: "Our School", variant: "yellow" },
] as const;

export function CareersPage() {
  return (
    <main id="main-content" className="overflow-visible bg-surface text-ink">
      <ImageHeroSlideshow slides={careersSlides} ariaLabel="Careers image slideshow" />
      <SecondaryNavigation items={secondaryItems} label="Join section navigation" />
      <BreadcrumbNavigation items={[{ label: "Join", href: "/join/" }, { label: "Careers" }]} />

      <div className="mx-auto w-[min(calc(100%-40px),1180px)] pb-20 pt-12 min-[500px]:pt-16">
        <TextIntroSection ariaLabel="Careers introduction">
          <p>MHIS welcomes inquiries from qualified, passionate educators and staff who are committed to student-centred learning and international education. Current vacancies and application instructions will be shared by the school administration when available.</p>
          <p>For career inquiries, please contact <a href="mailto:admin@mhischool.net">admin@mhischool.net</a>.</p>
        </TextIntroSection>

        <AccordionSection items={recruitmentItems} ariaLabel="Recruitment opportunities" idPrefix="careers-recruitment" className="mx-auto mt-8 max-w-[1180px]" />

        <div className="my-12 text-center"><ArrowLink href="/explore/safeguarding/">Our Commitment to Safeguarding</ArrowLink></div>

        <FullBleedImageBanner image={mediaUrl("/images/mhis-campus-exterior.jpg")} alt="MHIS students and community" ariaLabel="Create your future" eyebrow="Join MHIS" title={<>Create<br /><span className="text-brand-soft">Your Future</span></>} showOverlay showRibbon className="mt-12" />

        <DiamondCardCarousel items={benefitItems} />

        <div className="my-16 text-center"><ArrowLink href="/assets/docs/3c18c6dafb716f.pdf">Discover More</ArrowLink></div>

        <CascadingMediaCarousel items={facultyItems} title="Faculty Voices" ariaLabel="Faculty voices" />

        <section className="mt-24" aria-labelledby="careers-information-heading">
          <div className="mb-9 text-center">
            <SectionHeading id="careers-information-heading">Careers Information</SectionHeading>
            <p className="mx-auto mt-4 max-w-[620px] font-ui text-sm leading-7 text-ink-muted">Explore the experience, expectations and safeguards that shape work at MHIS.</p>
          </div>
          <AccordionSection items={careersInformationItems} ariaLabel="Careers information" idPrefix="careers-information" />
        </section>


        <RelatedLinksGrid items={relatedLinks} ariaLabel="More careers links" className="mt-12 pb-4" />
        <FullBleedImageBanner image={mediaUrl("/images/pyp8-graduates-group-0986.jpg")} alt="MHIS students in the school community" ariaLabel="MHIS community" className="mt-16" />
      </div>
    </main>
  );
}
