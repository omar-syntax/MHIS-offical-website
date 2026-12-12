import Image from "next/image";

import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ContentDivider } from "@/components/sections/ContentBlocks";
import { AdmissionsApplicationAccordion, NextStepTabs } from "@/components/sections/AdmissionsPageSections";
import { ImageFeatureRow } from "@/components/sections/ImageFeatureRow";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { DiamondButton } from "@/components/ui/DiamondButton";
import { ArrowLink } from "@/components/ui/ArrowLink";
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
    <main id="main-content" className="admissions-page bg-surface text-ink">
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
          <p>We recognize the joys and challenges of transition, whether to a new school in the same city or to a new continent, country, culture and school. Our admissions team is here to support you through your family&apos;s transition, and we strive to make the process welcoming and transparent.</p>
          <p>MHIS is committed to ensuring that all students learn and engage at the highest levels. This begins during the admissions process, as we meet and get to know the applicant. We want to understand your child as a learner, what your child will contribute to our community and how your child might benefit from our learning environment. Thank you for sharing your child with us!</p>
          <p><strong>We look forward to connecting with your family!</strong></p>
        </section>

        <ContentDivider className="admissions-divider admissions-divider--green" />

        <ImageFeatureRow
          title="International Baccalaureate World School"
          cardTitle="International Baccalaureate World School"
          cardLink="International Baccalaureate"
          description="MHIS offers the Diploma Program since 1982 and the Primary Years Program since 2017. MHIS is a candidate school for the Middle Years Program and the Career-related Program."
          href="/learn/ib/"
          image={mediaUrl("/images/pyp8-graduates-group-0957.jpg")}
        />
        <ImageFeatureRow
          title="International Accreditation"
          cardTitle="International Accreditation"
          cardLink="Our School"
          description="MHIS is accredited as an educational institution by the Middle States Association of Colleges and Schools, the Council of International Schools and the International Baccalaureate Organization."
          href="/explore/our-school/"
          image={mediaUrl("/images/mhis-campus-exterior.jpg")}
          reverse
        />
        <ImageFeatureRow
          title="Diverse Community"
          cardTitle="Diverse Community"
          cardLink="Parent Community"
          description="MHIS reflects the international community of Nasr City, Cairo, along with a strong local community presence. MHIS families represent over 80 nationalities, with the majority residing in Egypt due to their employment with international entities such as the United Nations, diplomatic missions and non-governmental organizations."
          href="/experience/parent-community/"
          image={mediaUrl("/images/students-community-heart-activity.jpg")}
          patterned
        />
        <ImageFeatureRow
          title="Responsibly Inclusive"
          cardTitle="Responsibly Inclusive"
          cardLink="Support Services"
          description="MHIS values the contributions of each student to the learning environment. To ensure that each student can learn at the highest levels, we continuously evaluate our capacity to support exceptional learners."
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
            <h2>Meet the Admissions Team</h2>
            <Image src={mediaUrl("/images/family-sports-bench.jpg")} alt="MHIS Admissions Team" width={1000} height={650} sizes="(min-width: 800px) 66vw, 100vw" />
            <p>From left to right: Meheret Alemu, Berhanu Sissay, Jessica Fortin, Hailemariam Seyoum</p>
          </div>
          <div className="contact-details">
            <h2>Connect with Us</h2>
            <h3>Virtual Connections</h3>
            <ArrowLink>Zoom Call</ArrowLink>
            <ContentDivider className="admissions-contact-divider admissions-divider--yellow" />
            <h3>Campus Visit</h3>
            <ArrowLink href="mailto:info@mhischool.net">info@mhischool.net</ArrowLink>
            <p>+251-11-318-5286 <span aria-hidden="true">|</span> +251-988-162-203</p>
          </div>
        </section>

        <ContentDivider className="admissions-divider admissions-divider--red" />

        <section className="admissions-policy">
          <div className="policy-copy">
            <h2>Admissions Policy</h2>
            <p>The Manaret Heliopolis International School serves the educational needs of the international community in Nasr City, Cairo. MHIS accepts students who can be successful in the regular academic program. MHIS does not discriminate on the basis of religion, ethnic or national origin, or gender in its admissions and educational policies.</p>
            <p>Admission is based upon completed application forms, previous school records and results from previous or current academic testing as required by MHIS staff to determine:</p>
            <ul>
              <li>The potential of the applicant to benefit from the educational services available.</li>
              <li>The capacity of the school to meet the educational needs of the applicant.</li>
              <li>The ability of the school to meet the behavioral or emotional needs of the applicant.</li>
            </ul>
          </div>
          <aside className="policy-links">
            <h3>Resource Links</h3>
            <ArrowLink href="/newfamilyexperience/" target="_blank" rel="noopener noreferrer">New Family Experience</ArrowLink>
            <ArrowLink href="/join/admissions/tuition/" target="_blank" rel="noopener noreferrer">Tuition and Fees</ArrowLink>
            <ArrowLink href="#" target="_blank" rel="noopener noreferrer">Frequently Asked Questions</ArrowLink>
          </aside>
        </section>

        <section className="admissions-final-actions" aria-label="Admissions navigation">
          <DiamondButton href="#" variant="yellow">Start your application</DiamondButton>
          <DiamondButton href="/experience/our-campus/" variant="green">Our Campus</DiamondButton>
          <DiamondButton href="/explore/our-school/" variant="yellow">Our School</DiamondButton>
          <DiamondButton href="/experience/parent-community/" variant="green">Our Community</DiamondButton>
        </section>
      </div>
    </main>
  );
}
