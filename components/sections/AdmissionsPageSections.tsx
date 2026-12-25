"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import { SchoolExperience, type SchoolExperienceItem } from "@/components/sections/SchoolExperience";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { siteContent } from "@/lib/constants/site";
import { mediaUrl } from "@/lib/media";

type ApplicationPanel = {
  readonly title: string;
  readonly image: string;
  readonly copy: ReactNode;
  readonly action?: { readonly label: string; readonly href: string; readonly variant: "yellow" | "red" | "green" };
};

const applicationPanels: readonly ApplicationPanel[] = [
  {
    title: "Preparing to Apply to MHIS",
    image: mediaUrl("/images/students-collaborative-learning.jpg"),
    copy: (
      <>
        <p>Admissions are open for the 2026/27 academic year for Pre-K to Grade 12 (PYP 1 – DP 2). Places are limited and subject to a successful application, admissions assessment, and parent interview.</p>
        <p><em>We recommend applying early and contacting the Admissions Office to confirm current space availability in the desired grade.</em></p>
      </>
    ),
    action: { label: "Tuition and fees", href: "/join/admissions/tuition/", variant: "yellow" },
  },
  {
    title: "Age and Grade Placement",
    image: mediaUrl("/images/elementary-block-building.jpg"),
    copy: (
      <>
        <p>Placement is guided by the student&apos;s age in October and by the results of the admissions assessment and previous school records.</p>
        <p>Pre-K is for children aged 2.6 in October, K1 for age 3.6, and K2 for age 4.6. Age must be appropriate for the grade level requested.</p>
        <p><a className="text-brand underline underline-offset-4" href={siteContent.officialAdmissionsUrl} target="_blank" rel="noopener noreferrer">Review the official admissions information</a> for the full age and grade guide.</p>
      </>
    ),
    action: { label: "Age and fees guide", href: "/join/admissions/tuition/", variant: "red" },
  },
  {
    title: "Assessment and Interview",
    image: mediaUrl("/images/middle-school-students-group.jpg"),
    copy: (
      <>
        <p>Although no academic prerequisites are required for acceptance into PYP 1, prospective students at this level are interviewed; they must be toilet-trained and able to speak and follow simple instructions.</p>
        <p>All other prospective students take relevant assessment tests, including entrance exams in English and Mathematics, and take part in an interview with both parents.</p>
        <p>Appointments for assessment testing can be made by contacting the Admissions Office by phone or email.</p>
      </>
    ),
    action: { label: "Contact Admissions", href: "/connect/contact/", variant: "yellow" },
  },
  {
    title: "Required Documents",
    image: mediaUrl("/images/school-community-event.jpg"),
    copy: (
      <>
        <p>The following documents are required as part of registration:</p>
        <ul className="list-disc pl-6">
          <li>Completed Registration Form (or submitted online registration)</li>
          <li>Copies of transcripts of previous school work</li>
          <li>Original birth certificate, or copy of passport for foreign students</li>
          <li>Medical certificate/report</li>
          <li>Admissions Payment Form, signed by the Administration and both parents</li>
          <li>Six passport photos (4×6)</li>
        </ul>
      </>
    ),
    action: { label: "Official admissions", href: siteContent.officialAdmissionsUrl, variant: "green" },
  },
  {
    title: "Transport and School Uniform",
    image: mediaUrl("/images/early-years-group-activity.jpg"),
    copy: (
      <>
        <p>MHIS buses are equipped with safety belts and a matron to assist students. Parents requiring bus transport can request a form from reception after the parent interview.</p>
        <p>The school uniform consists of dark grey trousers and a dark green school polo shirt for all sections.</p>
        <p>Contact the Admissions Office for current space availability and enrolment questions.</p>
      </>
    ),
    action: { label: "Email Admissions", href: `mailto:${siteContent.email}`, variant: "yellow" },
  },
];

export function AdmissionsApplicationAccordion() {
  const items: readonly SchoolExperienceItem[] = applicationPanels.map((panel, index) => ({
    id: `application-${index}`,
    label: panel.title,
    description: panel.copy,
    image: panel.image,
    href: panel.action?.href ?? "#",
    actionLabel: panel.action?.label ?? "More Information",
    variant: panel.action?.variant ?? "yellow",
  }));

  return (
    <SchoolExperience
      id="application-process"
      eyebrow="Application Process and Timeline"
      title="What You Need to Know"
      titleId="application-process-title"
      ariaLabel="Application process"
      items={items}
      plain
    />
  );
}

type NextStepPanel = {
  readonly id: string;
  readonly tab: string;
  readonly title: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly copy: ReactNode;
  readonly action?: { readonly label: string; readonly href: string };
};

const nextStepPanels: readonly NextStepPanel[] = [
  {
    id: "application",
    tab: "Application",
    title: "Submit Your Application",
    image: mediaUrl("/images/student-school-event-smile.jpg"),
    imageAlt: "Student using a laptop at MHIS",
    copy: (
      <>
        <p>Begin by completing the Registration Form or submitting an online registration through the official MHIS admissions page, and provide copies of transcripts of previous school work.</p>
        <p>Appointments for assessment testing are arranged by contacting the Admissions Office through the school phone numbers or email address.</p>
      </>
    ),
    action: { label: "Apply now", href: siteContent.officialAdmissionsUrl },
  },
  {
    id: "requirements",
    tab: "Documents",
    title: "Application Requirements",
    image: mediaUrl("/images/students-community-heart-activity.jpg"),
    imageAlt: "Students learning together at MHIS",
    copy: <p>Submit the completed registration form, previous school transcripts, original birth certificate or copy of passport for foreign students, medical certificate, Admissions Payment Form, and six passport photos (4×6).</p>,
    action: { label: "Tuition and Fees", href: "/join/admissions/tuition/" },
  },
  {
    id: "review",
    tab: "Assessment",
    title: "Assessment & Parent Interview",
    image: mediaUrl("/images/elementary-friends-event.jpg"),
    imageAlt: "MHIS students collaborating",
    copy: (
      <>
        <p>Prospective students in PYP 1 are interviewed. All other prospective students take relevant assessment tests, including entrance exams in English and Mathematics, to determine whether they have attained the minimum expected standard for each subject.</p>
        <p>Both parents take part in an interview with the school.</p>
      </>
    ),
  },
  {
    id: "decision",
    tab: "Placement",
    title: "Admissions Decision & Placement",
    image: mediaUrl("/images/pyp8-graduate-0519.jpg"),
    imageAlt: "MHIS students participating in school life",
    copy: (
      <>
        <p>Test results and former school records are used to assist in class placement scheduling. MHIS makes final placement decisions and may use various strategies to help bring a student to the required level; special academic support is offered at the discretion of the school.</p>
        <p>Admission may be declined for reasons including incomplete transcripts or records, low admission test scores or poor academic records, a history of disciplinary or substance abuse problems, or when classes have reached maximum enrolment numbers.</p>
      </>
    ),
  },
  {
    id: "enrollment",
    tab: "Enrollment",
    title: "Enrollment",
    image: mediaUrl("/images/elementary-student-play-area.jpg"),
    imageAlt: "Students participating in an MHIS activity",
    copy: (
      <>
        <p>Once the Admissions Payment Form is completed and signed by both the Administration and the parent, the family can prepare for the start of school.</p>
        <p>Thursday Extra Curricular Activities run from 12:30 pm to 2:45 pm, and school buses are available on request after the parent interview.</p>
      </>
    ),
    action: { label: "New Family Experience", href: "/newfamilyexperience/" },
  },
];

export function NextStepTabs() {
  const [activeId, setActiveId] = useState(nextStepPanels[0].id);

  const selectPanel = (id: string) => {
    setActiveId(id);
  };

  const moveTab = (index: number, direction: number) => {
    const nextIndex = (index + direction + nextStepPanels.length) % nextStepPanels.length;
    const nextId = nextStepPanels[nextIndex].id;
    setActiveId(nextId);
    document.getElementById(`next-step-tab-${nextId}`)?.focus();
  };

  return (
    <section className="featured-steps w-full" aria-labelledby="next-step-title">
      <h2 id="next-step-title" className="mb-[30px] font-display text-[38px] font-normal leading-[1.15] text-ink min-[800px]:text-[56px] min-[1220px]:text-[70px]">
        Take the Next Step
      </h2>

      <div
        className="relative mb-[22px] flex w-[calc(100%+30px)] flex-row flex-wrap justify-start overflow-hidden -mx-[15px] before:absolute before:bottom-0 before:left-0 before:top-0 before:z-[100] before:w-[15px] before:bg-surface before:content-[''] after:absolute after:bottom-0 after:right-0 after:top-0 after:z-[100] after:w-[15px] after:bg-surface after:content-[''] max-[799px]:hidden"
        role="tablist"
        aria-label="Admissions steps"
      >
        {nextStepPanels.map((panel, index) => {
          const active = panel.id === activeId;

          return (
            <div
              key={panel.id}
              className="relative z-[1] mb-[10px] ml-[15px] mr-[15px] w-[121.25px] shrink-0 text-center first:after:left-[-50%] last:after:w-screen after:absolute after:left-[-10px] after:top-[63px] after:block after:h-px after:w-[120vw] after:bg-[#e3e3e3] after:content-['']"
            >
              <button
                id={`next-step-tab-${panel.id}`}
                type="button"
                role="tab"
                className="group relative flex w-full flex-col items-center font-display font-bold text-ink outline-none"
                aria-selected={active}
                aria-controls={`next-step-panel-${panel.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => selectPanel(panel.id)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight") {
                    event.preventDefault();
                    moveTab(index, 1);
                  } else if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    moveTab(index, -1);
                  } else if (event.key === "Home") {
                    event.preventDefault();
                    setActiveId(nextStepPanels[0].id);
                    document.getElementById(`next-step-tab-${nextStepPanels[0].id}`)?.focus();
                  } else if (event.key === "End") {
                    event.preventDefault();
                    const lastPanel = nextStepPanels.at(-1);
                    if (lastPanel) {
                      setActiveId(lastPanel.id);
                      document.getElementById(`next-step-tab-${lastPanel.id}`)?.focus();
                    }
                  }
                }}
              >
                <span
                  className={`relative z-[1] flex h-[105px] w-[105px] items-center justify-center rounded-full font-display text-[28px] font-normal leading-none transition-all duration-[400ms] ${
                    active ? "text-white" : "text-ink"
                  } before:absolute before:left-1/2 before:top-0 before:z-0 before:block before:h-[110px] before:w-[110px] before:-translate-x-1/2 before:rotate-[-45deg] before:scale-[0.5192307692] before:bg-[url('/assets/302bb3b07281b8.svg')] before:bg-contain before:bg-center before:bg-no-repeat before:opacity-0 before:transition-[transform,opacity] before:duration-[300ms] before:content-[''] after:absolute after:left-1/2 after:top-[44px] after:z-[-1] after:block after:h-[20px] after:w-[96px] after:-translate-x-1/2 after:bg-surface after:transition-transform after:duration-[300ms] after:content-[''] ${
                    active ? "before:rotate-[-45deg] before:scale-100 before:opacity-100 after:scale-[1.3541666667]" : ""
                  }`}
                >
                  <span className="relative z-[1]">{index + 1}</span>
                </span>
                <span className={`relative text-center font-ui text-[12px] font-extrabold uppercase leading-[16px] tracking-[0.96px] transition-[color,transform] duration-[300ms] ${active ? "translate-y-[13px] text-brand" : "text-ink"} group-hover:text-brand group-focus-visible:text-brand`}>
                  {panel.tab}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {nextStepPanels.map((panel, index) => {
        const active = panel.id === activeId;

        return (
          <article
            key={panel.id}
            id={`next-step-panel-${panel.id}`}
            className={`relative border-0 max-[799px]:border-b max-[799px]:border-line max-[799px]:last:border-b-0 ${active ? "block" : "block min-[800px]:hidden"}`}
            role="tabpanel"
            aria-labelledby={`next-step-tab-${panel.id}`}
            aria-hidden={!active}
          >
            <header className="relative flex items-center py-[19px] min-[800px]:hidden">
              <button
                type="button"
                className="relative w-full pl-[42px] text-left font-display text-[22px] font-normal leading-[1.4] text-ink outline-none"
                aria-expanded={active}
                aria-controls={`next-step-content-${panel.id}`}
                onClick={() => selectPanel(active ? "" : panel.id)}
              >
                <span className="absolute left-px top-[-4px] font-display text-[45px] font-normal italic leading-[31px] text-brand">{index + 1}</span>
                {panel.title}
              </button>
            </header>

            <div
              id={`next-step-content-${panel.id}`}
              className={`${active ? "block" : "hidden"} relative pt-[25px] before:absolute before:left-0 before:right-0 before:top-0 before:block before:h-px before:content-[''] ${active ? "before:bg-brand" : "before:bg-[#e3e3e3]"} min-[800px]:pt-0 min-[800px]:before:hidden`}
              aria-hidden={!active}
            >
              <div className="flex min-w-0 flex-col min-[800px]:flex-row">
                <div className="relative z-10 min-w-0 min-[800px]:w-[56.1016949153%] min-[800px]:shrink-0 min-[800px]:filter-[drop-shadow(-7px_8px_16.9px_rgba(0,0,0,0.25))]">
                  <Image
                    src={panel.image}
                    alt={panel.imageAlt}
                    width={800}
                    height={1200}
                    sizes="(min-width: 800px) 56vw, 100vw"
                    className="block h-auto w-full"
                  />
                </div>
                <div className="relative min-w-0 flex-1 isolate px-0 pb-[30px] pt-[25px] min-[800px]:mt-[30px] min-[800px]:min-h-[512px] min-[800px]:px-[4.6610169492%] min-[800px]:pb-[50px] min-[800px]:pl-[2.9661016949%] min-[800px]:pt-[41px] min-[800px]:before:absolute min-[800px]:before:bottom-0 min-[800px]:before:right-0 min-[800px]:before:top-0 min-[800px]:before:-z-10 min-[800px]:before:block min-[800px]:before:w-[147.8764478764%] min-[800px]:before:bg-brand-wash min-[800px]:before:bg-[url('/assets/9822122e084356.svg')] min-[800px]:before:bg-bottom min-[800px]:before:bg-repeat-x min-[800px]:before:[background-size:auto_14px] min-[800px]:before:content-['']">
                  <header className="mb-[31px] flex items-center border-b border-brand pb-[24px] max-[799px]:hidden">
                    <h3 className="relative m-0 pl-[42px] font-display text-[22px] font-normal leading-[1.4] text-ink">
                      <span className="absolute left-px top-[-4px] font-display text-[45px] font-normal italic leading-[31px] text-brand">{index + 1}</span>
                      {panel.title}
                    </h3>
                  </header>
                  <div className="max-w-[410px] font-ui text-[14px] font-medium leading-[2] text-ink">
                    {panel.copy}
                    {panel.action ? (
                      <div className="mt-[31px]">
                        <ArrowLink href={panel.action.href}>{panel.action.label}</ArrowLink>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
