import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import Image from "next/image";

import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ContentDivider } from "@/components/sections/ContentBlocks";
import { AdmissionsApplicationAccordion, NextStepTabs } from "@/components/sections/AdmissionsPageSections";
import { ImageFeatureRow } from "@/components/sections/ImageFeatureRow";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { DiamondButton } from "@/components/ui/DiamondButton";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { siteContent } from "@/lib/constants/site";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const joinNavigation = siteNavigation.find((item) => item.href === "/join/");
const secondaryItems = joinNavigation?.children ?? [];

const admissionsSlides = [
  {
    image: mediaUrl("/images/school-community-event.jpg"),
    video: mediaUrl("/videos/Admissions%20Day.mov"),
    alt: "Admissions Day at MHIS",
  },
  { image: mediaUrl("/images/elementary-students-event.jpg"), alt: "Students learning together at MHIS" },
  { image: mediaUrl("/images/middle-school-students-group.jpg"), alt: "Middle-school students at MHIS" },
  { image: mediaUrl("/images/mhis-campus-exterior.jpg"), alt: "The MHIS campus" },
] as const;

export function AdmissionsPage() {
  return (
    <PublishedPageMain path="/join/admissions/" className="admissions-page bg-surface text-ink">
      <ImageHeroSlideshow slides={admissionsSlides} ariaLabel="Admissions image slideshow" />
      <SecondaryNavigation items={secondaryItems} label="Join section navigation" />
      <BreadcrumbNavigation
        items={[
          { label: "Join", href: "/join/" },
          { label: "Admissions" },
        ]}
      />

      <div className="admissions-page__body">

        <section className="admissions-intro">
          <p>Admissions are open for the 2026/27 academic year for Pre-K to Grade 12 (PYP 1 – DP 2). Places are limited and subject to a successful application, admissions assessment, and parent interview.</p>
          <p>We recognize the joys and challenges of transition, whether to a new school in the same city or to a new country and culture. Our admissions team is here to support you through your family&apos;s transition, and we strive to make the process welcoming and transparent.</p>
          <p>MHIS is committed to ensuring that all students learn and engage at the highest levels. This begins during the admissions process, as we meet and get to know the applicant and consider how each child will contribute to and benefit from our learning environment.</p>
        </section>

        <ContentDivider className="admissions-divider admissions-divider--green" />

        <ImageFeatureRow
          title="An IB World School"
          cardTitle="An IB World School"
          cardLink="International Baccalaureate"
          description="MHIS is an IB Authorized School offering the Primary Years Programme, Middle Years Programme, and Diploma Programme — a continuous IB education from the early years through graduation."
          href="/learn/ib/"
          image={mediaUrl("/images/pyp8-graduates-group-0957.jpg")}
        />
        <ImageFeatureRow
          title="Student-Centred Learning"
          cardTitle="Student-Centred Learning"
          cardLink="Our Approach"
          description="We adopt a student-centred approach to learning, making decisions based on what works best for learning and grounding our practice in research-based methods."
          href="/explore/our-values/"
          image={mediaUrl("/images/mhis-campus-exterior.jpg")}
          reverse
        />
        <ImageFeatureRow
          title="A Cairo Community"
          cardTitle="A Cairo Community"
          cardLink="Parent Community"
          description="Located in Nasr City, Cairo, MHIS brings together families from Egypt and around the world in a welcoming, inclusive school community."
          href="/experience/parent-community/"
          image={mediaUrl("/images/students-community-heart-activity.jpg")}
          patterned
        />
        <ImageFeatureRow
          title="Inclusive Support"
          cardTitle="Inclusive Support"
          cardLink="Student Support Services"
          description="MHIS is committed to inclusive education and individualized student support, including a dedicated Special Education Needs department."
          href="/learn/student-support/"
          image={mediaUrl("/images/elementary-students-play-area.jpg")}
          reverse
          patterned
        />

        <ContentDivider className="admissions-divider admissions-divider--yellow" />
        <AdmissionsApplicationAccordion />

        <ContentDivider className="admissions-divider admissions-divider--red" />

        <NextStepTabs />

        <ContentDivider className="admissions-divider admissions-divider--green" />

        <section className="admissions-contact">
          <div className="admissions-team-card">
            <h2>Visit the Campus</h2>
            <Image src={mediaUrl("/images/family-sports-bench.jpg")} alt="Families on the MHIS campus" width={1000} height={650} sizes="(min-width: 800px) 66vw, 100vw" />
            <p>Physical tours are available by advance booking, and a virtual tour is available online.</p>
          </div>
          <div className="contact-details">
            <h2>Connect with Us</h2>
            <h3>Virtual Tour</h3>
            <ArrowLink href={siteContent.virtualTourUrl} target="_blank" rel="noopener noreferrer">Explore the virtual tour</ArrowLink>
            <ContentDivider className="admissions-contact-divider admissions-divider--yellow" />
            <h3>Admissions Enquiries</h3>
            <ArrowLink href={`mailto:${siteContent.email}`}>{siteContent.email}</ArrowLink>
            <p>
              <a href={siteContent.phoneAdmissionsHref}>{siteContent.phoneAdmissions}</a>
              <span aria-hidden="true"> | </span>
              <a href={siteContent.phonePrimaryHref}>{siteContent.phonePrimary}</a>
            </p>
          </div>
        </section>

        <ContentDivider className="admissions-divider admissions-divider--red" />

        <section className="admissions-policy">
          <div className="policy-copy">
            <h2>Admissions Policy</h2>
            <p>Manaret Heliopolis International School serves families in Nasr City, Cairo and the wider international community. Admission is based on completed application forms, previous school records, and assessment results as required by the school.</p>
            <p>For prospective students entering PYP 1, no academic prerequisites are required; children are interviewed and must be toilet-trained and able to speak and follow simple instructions. All other prospective students complete relevant assessment tests, including entrance exams in English and Mathematics, followed by an interview with both parents.</p>
            <ul>
              <li>Completed Registration Form or online registration</li>
              <li>Copies of transcripts of previous school work</li>
              <li>Original birth certificate, or copy of passport for foreign students</li>
              <li>Medical certificate/report and six passport photos (4×6)</li>
            </ul>
          </div>
          <aside className="policy-links">
            <h3>Resource Links</h3>
            <ArrowLink href="/newfamilyexperience/">New Family Experience</ArrowLink>
            <ArrowLink href="/join/admissions/tuition/">Tuition and Fees</ArrowLink>
            <ArrowLink href={siteContent.officialAdmissionsUrl} target="_blank" rel="noopener noreferrer">Official Admissions Information</ArrowLink>
          </aside>
        </section>

        <section className="admissions-final-actions" aria-label="Admissions navigation">
          <DiamondButton href={siteContent.officialAdmissionsUrl} variant="yellow">Start your application</DiamondButton>
          <DiamondButton href="/experience/our-campus/" variant="green">Our Campus</DiamondButton>
          <DiamondButton href="/explore/our-school/" variant="yellow">Our School</DiamondButton>
          <DiamondButton href="/experience/parent-community/" variant="green">Our Community</DiamondButton>
        </section>
      </div>
    </PublishedPageMain>
  );
}
