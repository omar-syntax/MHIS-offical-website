import { PageJsonLd } from "@/components/seo/StructuredData";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/connect/contact/");

import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { ContactEmailForm } from "@/components/contact/ContactEmailForm";
import { siteContent } from "@/lib/constants/site";

export default function ContactRoute() {
  return (
    <main id="main-content" className="overflow-hidden bg-surface text-ink">
      <PageJsonLd path="/connect/contact/" />
      <BreadcrumbNavigation items={[{ label: "Connect", href: "/connect/" }, { label: "Contact" }]} />
      <section className="mx-auto w-[min(calc(100%-40px),1180px)] py-16">
        <h1 className="page-title">Contact MHIS</h1>

        <div className="mt-6 w-full">
          <p className="font-ui text-lg leading-8 sm:whitespace-nowrap">{siteContent.address}</p>
          <p className="mt-4 font-ui text-lg leading-8">
            <a href={`mailto:${siteContent.email}`}>{siteContent.email}</a>
          </p>
          <p className="mt-2 font-ui text-lg leading-8">
            <a href={siteContent.phonePrimaryHref}>{siteContent.phonePrimary}</a>
            <br />
            <a href={siteContent.phoneSecondaryHref}>{siteContent.phoneSecondary}</a>
            <br />
            <a href={siteContent.phoneMobileHref}>{siteContent.phoneMobile}</a>
            <br />
            <a href={siteContent.phoneAdmissionsHref}>{siteContent.phoneAdmissions}</a>
          </p>
          <p className="mt-4 font-ui text-lg leading-8">Office hours: {siteContent.hours}</p>
        </div>

        <div className="mt-12 w-full">
          <ContactEmailForm />
        </div>
      </section>
    </main>
  );
}
