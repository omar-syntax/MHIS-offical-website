import { PublishedPageMain } from "@/components/cms-editor/PublishedPageMain";
import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { SafeguardingPractices } from "@/components/sections/SafeguardingPageSections";
import { ContentDivider } from "@/components/sections/ContentBlocks";
import { DiamondButton } from "@/components/ui/DiamondButton";
import Image from "next/image";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const exploreNavigation = siteNavigation.find((item) => item.href === "/explore/");
const secondaryItems = exploreNavigation?.children ?? [];

const actionLinks = [
  { label: "Safeguarding Handbook", href: "/assets/docs/ab5c66e3fb9686.pdf" },
  { label: "Reporting Form", href: "https://docs.google.com/forms/d/e/1FAIpQLSdMJQL4DWgwujMFR9wiw4F5PZAlDgtc4CxM4_Oana-91p8pSw/viewform" },
  { label: "Visitor Form", href: "https://forms.gle/UrydniwrhVMR7Pa78" },
] as const;

export function SafeguardingPage() {
  return (
    <PublishedPageMain path="/explore/safeguarding/" className="safeguarding-page bg-surface text-ink">
      <ImageHeroSlideshow
        slides={[{ image: mediaUrl("/images/elementary-building-blocks.jpg"), alt: "The MHIS campus" }]}
        ariaLabel="Safeguarding"
        showControls={false}
        fullViewport={false}
        staticAspectRatio={2.446}
      />

      <SecondaryNavigation items={secondaryItems} />

      <BreadcrumbNavigation
        items={[
          { label: "Explore", href: "/explore/" },
          { label: "Safeguarding" },
        ]}
      />

      <div className="safeguarding-page__body">
        <section className="safeguarding-featured-title">
          <h1>Safeguarding and Child Protection</h1>
        </section>

        <section className="safeguarding-intro">
          <p>MHIS is committed to providing a safe, supportive, and respectful learning environment for every student. Detailed safeguarding and child protection policies will be published here once confirmed by the school.</p>
          <p>To ensure this happens, we ask that our students, our parents, and our faculty and staff are familiar with our child protection and safeguarding Handbook to educate themselves about how to identify and respond to concerns. As a member of our school community, we ask that you recognize your role and responsibility to safeguard students and to keep an eye out for one another.</p>
        </section>

        <section className="safeguarding-actions" aria-label="Safeguarding resources">
          {actionLinks.map((action) => (
            <DiamondButton key={action.href} href={action.href} variant="yellow" className="safeguarding-diamond">
              {action.label}
            </DiamondButton>
          ))}
        </section>

        <SafeguardingPractices />

        <section className="gsc-section" aria-labelledby="gsc-title">
          <h2 id="gsc-title">Global Safeguarding Collaborative Member</h2>
          <p>Membership in the Global Safeguarding Collaborative strengthens MHIS&apos;s ability to develop and benchmark its safeguarding and child protection practices against international standards and peer schools. It provides access to expert guidance, practical frameworks, and professional collaboration that support a proactive, consistent, whole-school approach to student safety.</p>
        </section>

        <div className="gsc-logo">
          <Image src={mediaUrl("/images/Nextera-logo-light.png")} alt="" width={231} height={80} />
        </div>

        <ContentDivider className="safeguarding-divider" />
      </div>
    </PublishedPageMain>
  );
}
