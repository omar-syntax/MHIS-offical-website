"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";

import { DiamondButton } from "@/components/ui/DiamondButton";
import { mediaUrl } from "@/lib/media";

type SupportPanel = {
  readonly id: "who" | "what" | "commitment" | "affiliations" | "support";
  readonly title: string;
  readonly content: ReactNode;
};

const supportPanels: readonly SupportPanel[] = [
  {
    id: "who",
    title: "Who Are We",
    content: (
      <>
        <p>Our Department of Student Support Services consists of a diverse and skilled group of professionals dedicated to supporting the varied needs of our students. The team includes specialists in:</p>
        <ul>
          <li><strong>Learning Support:</strong> Offered in each section, with learning-support teachers available across grade levels from Early Years through Grade 5.</li>
          <li><strong>English as an Additional Language:</strong> Support for students who are developing their English language proficiency.</li>
          <li><strong>Occupational Therapy:</strong> Support for daily living and academic skills.</li>
          <li><strong>Speech and Language Therapy:</strong> Assistance with speech, language, and communication challenges.</li>
          <li><strong>Counseling:</strong> Emotional and social support, university guidance, and career guidance.</li>
          <li><strong>Evaluations:</strong> Educational, speech-language, and occupational-therapy evaluations conducted by qualified specialists.</li>
          <li><strong>Student Transition Educational Program:</strong> Support for students with more intensive needs.</li>
        </ul>
      </>
    ),
  },
  {
    id: "what",
    title: "What Do We Do",
    content: (
      <>
        <p>At MHIS, we utilize a Multi-Tiered System of Support approach, specifically through our Response to Intervention framework. This system allows us to identify students&apos; academic, emotional, and behavioral needs early and provide the appropriate level of intervention.</p>
        <ul>
          <li><strong>Tier 1 and Tier 2:</strong> Interventions occur within the classroom through differentiated instruction and in-class support.</li>
          <li><strong>Tier 3:</strong> Students receive intensive, specialized support through individualized strategies created by Student Support Teams in collaboration with teachers and parents.</li>
        </ul>
      </>
    ),
  },
  {
    id: "commitment",
    title: "Our Commitment",
    content: <p>At MHIS, we believe in being “responsibly inclusive,” meaning we are committed to supporting all students while being transparent about the scope of services we can offer. Our goal is to ensure that each student receives the support they need while maintaining the integrity of our inclusive environment.</p>,
  },
  {
    id: "affiliations",
    title: "Affiliations",
    content: (
      <div className="flex flex-col gap-8 min-[600px]:flex-row min-[600px]:items-start min-[600px]:justify-between">
        <p className="m-0 max-w-[48rem]">MHIS is proud to be a member of several esteemed organizations, including SENIA, ISCA, and the Multilingual Research Center. Since April 2022, we have also been a member of Next Frontier Inclusion, reflecting our commitment to advancing inclusive education practices.</p>
        <Image src={mediaUrl("/images/accreditations/senia.png")} alt="SENIA" width={120} height={90} className="h-auto w-24 shrink-0 object-contain object-left" />
      </div>
    ),
  },
  {
    id: "support",
    title: "Support",
    content: (
      <>
        <p>While our team is equipped to address a wide range of needs, we are particularly mindful of the necessity to recognize and respond appropriately to students with severe behavioral and emotional challenges. This understanding shapes our inclusion policies and practices, ensuring that we provide the most suitable support for each child.</p>
        <p>If you have specific questions about how our Student Support Services can meet your child&apos;s needs, please reach out to <a href="mailto:info@mhischool.net">info@mhischool.net</a>.</p>
      </>
    ),
  },
];

function SupportContent({ panel, labelledBy, id }: { readonly panel: SupportPanel; readonly labelledBy?: string; readonly id: string }) {
  return (
    <div id={id} aria-labelledby={labelledBy} className="support-content max-w-[70ch] font-ui text-base leading-[1.75] text-ink [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_li]:mb-3 [&_p]:mb-5 [&_p:last-child]:mb-0 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6">
      {panel.content}
    </div>
  );
}

export function StudentSupportTabs() {
  const [activeId, setActiveId] = useState<SupportPanel["id"]>("who");
  const activePanel = supportPanels.find((panel) => panel.id === activeId) ?? supportPanels[0];

  return (
    <section className="mx-auto mb-20 mt-16 w-[min(calc(100%-40px),1180px)] min-[800px]:mb-28" aria-labelledby="support-tabs-title">
      <h2 id="support-tabs-title" className="sr-only">Student Support Services information</h2>

      <nav className="hidden flex-wrap gap-x-8 gap-y-2 border-b border-border min-[600px]:flex" role="tablist" aria-label="Student Support Services">
        {supportPanels.map((panel) => {
          const active = panel.id === activeId;
          return (
            <button
              key={panel.id}
              id={`support-tab-${panel.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`support-panel-${panel.id}`}
              onClick={() => setActiveId(panel.id)}
              className={`relative border-0 bg-transparent px-0 py-3 font-serif text-xl font-normal text-muted transition-colors duration-300 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft focus-visible:ring-offset-2 ${active ? "text-ink" : ""}`}
            >
              {panel.title}
              <span className={`absolute inset-x-0 bottom-0 h-1 origin-left bg-brand transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`} aria-hidden="true" />
            </button>
          );
        })}
      </nav>

      <div className="hidden min-[600px]:block">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={activePanel.id}
            id={`support-panel-${activePanel.id}`}
            role="tabpanel"
            aria-labelledby={`support-tab-${activePanel.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="pt-8"
          >
            <SupportContent id={`support-desktop-content-${activePanel.id}`} panel={activePanel} labelledBy={`support-tab-${activePanel.id}`} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="min-[600px]:hidden">
        {supportPanels.map((panel) => {
          const active = panel.id === activeId;
          return (
            <article key={panel.id} className="border-b border-border">
              <button
                id={`support-mobile-heading-${panel.id}`}
                type="button"
                aria-expanded={active}
                aria-controls={`support-mobile-content-${panel.id}`}
                onClick={() => setActiveId(panel.id)}
                className={`relative block w-full border-0 bg-transparent py-5 pr-8 text-left font-serif text-2xl font-normal text-muted transition-colors duration-300 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft ${active ? "text-brand" : ""}`}
              >
                <span className="absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                  <span className={`absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-300 ${active ? "scale-y-0" : "scale-y-100"}`} />
                </span>
                {panel.title}
              </button>
              <div id={`support-mobile-content-${panel.id}`} hidden={!active} className="pb-7">
                <SupportContent id={`support-mobile-content-copy-${panel.id}`} panel={panel} labelledBy={`support-mobile-heading-${panel.id}`} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function StudentSupportIntro() {
  return (
    <section className="mx-auto mt-16 w-[min(calc(100%-40px),1180px)] min-[800px]:mt-20" aria-labelledby="support-intro-title">
      <h1 id="support-intro-title" className="sr-only">Student Support Services</h1>
      <p className="mx-auto max-w-[68rem] font-ui text-lg leading-[1.75] text-ink">At the Manaret Heliopolis International School (MHIS), we are committed to fostering an inclusive learning environment that ensures every student can achieve their fullest potential. Our mission is to ensure that all students learn and engage at the highest levels. We strive to empower students to develop agency and the skills necessary, in keeping with their needs, to excel in the curriculum and life.</p>
    </section>
  );
}

export function StudentSupportFinalLinks() {
  const links = [
    { label: "Admissions", href: "/join/admissions/", variant: "yellow" as const },
    { label: "Careers", href: "/join/careers/", variant: "green" as const },
    { label: "Our School", href: "/explore/our-school/", variant: "yellow" as const },
  ];

  return (
    <nav className="mx-auto mb-24 mt-20 grid w-[min(calc(100%-40px),1000px)] grid-cols-1 justify-items-center gap-8 min-[700px]:grid-cols-3 min-[700px]:gap-10" aria-label="More MHIS information">
      {links.map((link) => (
        <DiamondButton key={link.href} href={link.href} variant={link.variant} ariaLabel={link.label}>
          {link.label}
        </DiamondButton>
      ))}
    </nav>
  );
}
