import type { ReactNode } from "react";

import { AccordionSection, type AccordionSectionItem } from "@/components/sections/AccordionSection";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ContentDivider } from "@/components/sections/ContentBlocks";
import { DiamondButton } from "@/components/ui/DiamondButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

const resourceLinks = [
  { label: "Transition & Orientation", href: "#orientation", tone: "yellow" as const },
  { label: "New Family Checklist", href: "#checklist", tone: "green" as const },
  { label: "Student Life at MHIS", href: "#student-life", tone: "yellow" as const },
  { label: "Academic Sections", href: "#academics", tone: "green" as const },
  { label: "Community Life", href: "#community-life", tone: "yellow" as const },
  { label: "Messages from MHIS", href: "#communications", tone: "green" as const },
  { label: "School Calendar", href: "/calendar/", tone: "yellow" as const },
  { label: "Parent Portal", href: "/parentportal/", tone: "green" as const },
];

const checklistItems: readonly AccordionSectionItem[] = [
  {
    id: "tuition-fees",
    title: "Tuition and Fees Timelines and Deadlines",
    content: (
      <div className="space-y-4">
        <p>Review tuition and fee schedules, payment timelines, and any required enrollment deposits. Confirm the applicable schedule with the Admissions Office before making arrangements.</p>
        <p><ArrowLink href="/join/admissions/tuition/">Tuition and Fees</ArrowLink></p>
      </div>
    ),
  },
  {
    id: "physical-exam",
    title: "Download the Annual Physical Exam",
    content: <p>Complete the required student health/physical exam form as part of enrollment. If you need the current form, please contact the Admissions Office at <a className="text-brand underline underline-offset-4" href="mailto:info@mhischool.net">info@mhischool.net</a>.</p>,
  },
  {
    id: "step-1",
    title: "Step 1: Activate Your MHIS Parent Email Address",
    content: <p>Once your family account is created, activate your MHIS parent email/login credentials and confirm you can access school communications.</p>,
  },
  {
    id: "step-2",
    title: "Step 2: Access the MHIS Electronic Platforms",
    content: <p>Sign in to the MHIS platforms used for family communications, student information, and school updates. If you need technical help, contact the school office for support.</p>,
  },
  {
    id: "step-3",
    title: "Step 3: Complete Forms in PowerSchool",
    content: <p>Complete the required enrollment and student forms in PowerSchool so the school can finalize your child’s records before the first day.</p>,
  },
];

const transitionItems: readonly AccordionSectionItem[] = [
  {
    id: "orientation",
    title: "Orientation & First Days",
    content: <p>Our team will share orientation details, first-day guidance, and key contacts to help your child feel ready and welcomed. Watch for messages from Admissions and your school section.</p>,
  },
  {
    id: "documents",
    title: "Documents & Records",
    content: <p>Families are responsible for submitting required application/enrollment documents promptly. This helps MHIS prepare class placement, support services, and a smooth start.</p>,
  },
  {
    id: "questions",
    title: "Questions & Support",
    content: <p>If you have questions at any point, the Admissions Office is your first point of contact. We are happy to connect you with the right team.</p>,
  },
];

const communicationItems: readonly AccordionSectionItem[] = [
  {
    id: "august-2026",
    title: "For Families Entering in August 2026",
    content: <p>Welcome messages, reminders, and key onboarding communications for families joining MHIS in August 2026 will be shared here and by email. Please keep an eye on your inbox for the latest updates from the Admissions Office.</p>,
  },
];

function AnchorDivider({ id, color }: { readonly id: string; readonly color: "green" | "yellow" | "red" }) {
  return (
    <div id={id} className="new-family-anchor">
      <ContentDivider className={`admissions-divider ${color === "yellow" ? "admissions-divider--yellow" : color === "red" ? "admissions-divider--red" : ""}`.trim()} />
    </div>
  );
}

export function NewFamilyIntroSection() {
  return (
    <section className="new-family-intro" aria-labelledby="new-family-intro-title">
      <div className="new-family-intro__content">
        <SectionHeading id="new-family-intro-title">Welcome to the MHIS Community!</SectionHeading>
        <div className="new-family-intro__text">
          <p>You are preparing for a significant transition for your family. At Manaret Heliopolis International School, we understand both the excitement and the questions that come with joining a new school community.</p>
          <p>Our Admissions Office team is with you and ready to support you through every step, from enrollment and orientation to your child&apos;s first day on campus.</p>
          <p><strong>We look forward to welcoming our new MHIS learners!</strong></p>
        </div>
      </div>
      <aside className="new-family-intro__card" aria-label="Admissions team">
        <p className="new-family-intro__card-label">MHIS Admissions Team</p>
        <p className="new-family-intro__card-text">Meheret, Berhanu, Jess and Haile are here to help your family transition smoothly into life at MHIS.</p>
        <ArrowLink href="mailto:info@mhischool.net">Contact Admissions</ArrowLink>
      </aside>
    </section>
  );
}

export function NewFamilyResourcesSection() {
  return (
    <section className="new-family-resources" aria-labelledby="new-family-resources-title">
      <SectionHeading id="new-family-resources-title">Resources</SectionHeading>
      <div className="new-family-resources__grid">
        {resourceLinks.map((link) => (
          <DiamondButton key={link.label} href={link.href} variant={link.tone}>
            {link.label}
          </DiamondButton>
        ))}
      </div>
    </section>
  );
}

export function NewFamilyContactSection() {
  return (
    <section className="new-family-contact" aria-labelledby="new-family-contact-title">
      <SectionHeading id="new-family-contact-title">Contact Us</SectionHeading>
      <div className="new-family-contact__grid">
        <article className="new-family-contact__card">
          <h3 className="new-family-contact__card-title">Admissions Office</h3>
          <p><a className="text-brand underline underline-offset-4" href="mailto:info@mhischool.net">info@mhischool.net</a></p>
          <p>+20 120 150 0294</p>
          <h3 className="new-family-contact__card-title">Other MHIS Contacts</h3>
          <p>Find key contacts and family resources in the <a className="text-brand underline underline-offset-4" href="/parentportal/">Parent Portal</a>.</p>
        </article>
        <article className="new-family-contact__card">
          <h3 className="new-family-contact__card-title">Drop-In Zoom Call</h3>
          <p>Join to ask a question or just to chat.</p>
          <p>Every Wednesday, 4:00–4:30 PM (EAT / GMT+3).</p>
          <p><a className="text-brand underline underline-offset-4" href="https://zoom.us/j/7038032908?pwd=bGc2RHFSQllmWWpsMW9uOTBlT1p2Zz09" target="_blank" rel="noopener noreferrer">Join Zoom call</a></p>
          <h3 className="new-family-contact__card-title">Personal Zoom Call</h3>
          <p>Need a one-on-one conversation? Email <a className="text-brand underline underline-offset-4" href="mailto:info@mhischool.net">info@mhischool.net</a> to arrange a personal Zoom call.</p>
        </article>
      </div>
      <AnchorDivider id="orientation" color="green" />
    </section>
  );
}

export function NewFamilyTransitionSection() {
  return (
    <section className="new-family-section" aria-labelledby="new-family-transition-title">
      <SectionHeading id="new-family-transition-title">Transition and Orientation</SectionHeading>
      <AccordionSection items={transitionItems} ariaLabel="Transition and orientation" idPrefix="new-family-transition" defaultOpenId="orientation" className="mt-6" />
      <AnchorDivider id="checklist" color="yellow" />
    </section>
  );
}

export function NewFamilyChecklistSection() {
  return (
    <section className="new-family-section" aria-labelledby="new-family-checklist-title">
      <SectionHeading id="new-family-checklist-title">New Family Enrollment Checklist</SectionHeading>
      <AccordionSection items={checklistItems} ariaLabel="New family enrollment checklist" idPrefix="new-family-checklist" className="mt-6" />
      <AnchorDivider id="academics" color="green" />
    </section>
  );
}

export function NewFamilyAcademicsSection() {
  return (
    <section className="new-family-section" aria-labelledby="new-family-academics-title">
      <SectionHeading id="new-family-academics-title">Academic Sections</SectionHeading>
      <div className="new-family-academics__grid">
        <article className="new-family-academics__card">
          <h3 className="new-family-academics__card-title">Elementary School</h3>
          <p>Early Years 3 to Grade 5. Explore learning, routines, and resources for young learners.</p>
          <ArrowLink href="/learn/elementary/">Elementary School</ArrowLink>
        </article>
        <article className="new-family-academics__card">
          <h3 className="new-family-academics__card-title">Middle School</h3>
          <p>Grades 6–8. Find information about the Middle School program and student life.</p>
          <ArrowLink href="/learn/middle-school/">Middle School</ArrowLink>
        </article>
        <article className="new-family-academics__card">
          <h3 className="new-family-academics__card-title">High School</h3>
          <p>Grades 9–12. Learn about pathways, IB programs, and preparation for what comes next.</p>
          <ArrowLink href="/learn/high-school/">High School</ArrowLink>
        </article>
      </div>
      <AnchorDivider id="student-life" color="red" />
    </section>
  );
}

export function NewFamilyCommunitySection() {
  return (
    <section className="new-family-section" aria-labelledby="new-family-community-title">
      <div id="community-life" className="new-family-anchor-target" />
      <SectionHeading id="new-family-community-title">Stay in Touch with MHIS</SectionHeading>
      <div className="new-family-community__grid">
        <article className="new-family-community__card">
          <h3 className="new-family-contact__card-title">Parent Connections</h3>
          <p>Connect with other families and stay informed about school life and community events.</p>
          <ArrowLink href="/experience/parent-community/">Parent Community</ArrowLink>
        </article>
        <article className="new-family-community__card">
          <h3 className="new-family-contact__card-title">Student Life</h3>
          <p>Discover activities, athletics, and the everyday experiences that help students belong.</p>
          <ArrowLink href="/experience/activities/">Activities</ArrowLink>
        </article>
        <article className="new-family-community__card">
          <h3 className="new-family-contact__card-title">Life in Cairo</h3>
          <p>New to Cairo? Explore our host-country resources and practical information for families.</p>
          <ArrowLink href="/experience/host-country/">Host Country</ArrowLink>
        </article>
      </div>
      <AnchorDivider id="communications" color="yellow" />
    </section>
  );
}

export function NewFamilyCommunicationsSection() {
  return (
    <section className="new-family-section" aria-labelledby="new-family-communications-title">
      <SectionHeading id="new-family-communications-title">Communications Sent to New Families</SectionHeading>
      <AccordionSection items={communicationItems} ariaLabel="Communications sent to new families" idPrefix="new-family-comms" defaultOpenId="august-2026" className="mt-6" />
    </section>
  );
}
