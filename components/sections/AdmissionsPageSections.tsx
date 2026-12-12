"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import { SchoolExperience, type SchoolExperienceItem } from "@/components/sections/SchoolExperience";
import { ArrowLink } from "@/components/ui/ArrowLink";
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
        <p>We recognize the joys and challenges of transition, whether to a new school in the same city or to a new continent, country, culture and school. Our admissions team is here to support you through your family&apos;s transition, and we strive to make the process welcoming and transparent.</p>
        <p><em>We highly recommend applying early to ensure space availability, to avoid delays in starting school and to support your family&apos;s transition into MHIS.</em></p>
      </>
    ),
    action: { label: "Tuition and fees", href: "/join/admissions/tuition/", variant: "yellow" },
  },
  {
    title: "Applying to Early Years 3 and 4",
    image: mediaUrl("/images/elementary-block-building.jpg"),
    copy: (
      <>
        <p>Early Years 3 and Early Years 4 include students from ages 3 to 5.</p>
        <p><strong>Applications Open:</strong> 1 November for the next school year</p>
        <p><strong>Starting School:</strong> EY3 and EY4 students may start school at any time</p>
        <p><strong>Deadline:</strong> None</p>
      </>
    ),
    action: { label: "More Information", href: "#", variant: "red" },
  },
  {
    title: "Applying from within Egypt",
    image: mediaUrl("/images/middle-school-students-group.jpg"),
    copy: (
      <>
        <p>Applicants already living or attending school in Egypt are considered local applicants. The local applicant process is designed to support a planned and positive transition.</p>
        <p><strong>Applications Open:</strong> 1 November for the next school year</p>
        <p><strong>Starting School:</strong> August enrollment only</p>
        <p><strong>Deadline:</strong> 15 May for the next school year</p>
      </>
    ),
    action: { label: "More Information", href: "#", variant: "yellow" },
  },
  {
    title: "Applying from outside of Egypt",
    image: mediaUrl("/images/school-community-event.jpg"),
    copy: (
      <>
        <p>Applicants living outside Egypt are international applicants. International applications are considered in order of receipt of all application requirements. Applicants are admitted on a space-available basis.</p>
        <p><strong>Applications Open:</strong> 1 November for the next school year</p>
        <p><strong>Starting School:</strong> Open throughout the school year for Early Years 5 to grade 8. Contact the school for grades 9–12.</p>
        <p><strong>Deadline:</strong> None</p>
      </>
    ),
    action: { label: "More Information", href: "#", variant: "green" },
  },
  {
    title: "Space Availability",
    image: mediaUrl("/images/early-years-group-activity.jpg"),
    copy: (
      <>
        <p>Spaces may be limited in some grade levels and in some student support services programs. Families whose children may need special services are encouraged to contact the school early.</p>
        <p>As an international community school, MHIS was founded for the children of the international community. Spaces for Egyptian citizen students are therefore limited.</p>
        <p>Contact the Admissions Office for current space availability.</p>
      </>
    ),
    action: { label: "Email Admissions", href: "mailto:info@mhischool.net", variant: "yellow" },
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
      showBottomRibbon={false}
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
    tab: "Online Application",
    title: "Online Application",
    image: mediaUrl("/images/student-school-event-smile.jpg"),
    imageAlt: "Student using a laptop at MHIS",
    copy: (
      <>
        <p>We recommend completing the initial application form on a computer. You will need electronic passport-style photos of the applicant and parents/guardians to submit the application form.</p>
        <p>You can access your account and stay up-to-date with your child&apos;s application through the OpenApply mobile app: <a className="text-brand underline underline-offset-4" href="https://apps.apple.com/us/app/openapply/id1595515256">iOS (Apple)</a> or <a className="text-brand underline underline-offset-4" href="https://play.google.com/store/apps/details?id=com.fariaedu.openapply&pli=1">Android</a>.</p>
      </>
    ),
    action: { label: "Start your application", href: "#" },
  },
  {
    id: "requirements",
    tab: "Application Requirements",
    title: "Application Requirements",
    image: mediaUrl("/images/students-community-heart-activity.jpg"),
    imageAlt: "Students learning together at MHIS",
    copy: <p>After submitting the application form, you will see a personalized Checklist of application requirements. Parents are responsible for obtaining the application requirements.</p>,
    action: { label: "Tuition and Fees", href: "/join/admissions/tuition/" },
  },
  {
    id: "review",
    tab: "Application Review and Feedback",
    title: "Application Review and Feedback",
    image: mediaUrl("/images/elementary-friends-event.jpg"),
    imageAlt: "MHIS students collaborating",
    copy: (
      <>
        <p>After all admissions requirements are received, the Admissions Committee will review the applicant&apos;s file and provide an admissions decision, or request additional information. This can include internal and/or external assessments, applicant interviews or observations, additional information from the applicant&apos;s current school and any other information that allows MHIS to make the best decision for the applicant.</p>
        <p>During the school year, when school is in session, the Admissions Committee provides feedback within two weeks of receipt of a completed application.</p>
      </>
    ),
  },
  {
    id: "decision",
    tab: "Admissions Decision",
    title: "Admissions Decision",
    image: mediaUrl("/images/pyp8-graduate-0519.jpg"),
    imageAlt: "MHIS students participating in school life",
    copy: (
      <>
        <p>If an applicant is accepted and a space is available, the family will receive an offer of acceptance requesting completion of the Enrollment Contract to confirm the space.</p>
        <p>If an applicant is accepted but no space is available, the applicant is placed on the wait list or wait pool, based on the Applicant Priority Guidelines.</p>
        <p>If the Admissions Committee determines that the school is unable to provide the appropriate academic program, supports and/or environment for the applicant, the family will be notified that the application is not accepted. The admissions team can provide recommendations for alternative schooling options in Cairo.</p>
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
        <p>Once the completed Enrollment Contract is received, the applicant&apos;s space at MHIS is confirmed.</p>
        <p>If applying for enrollment at a future date, the Admissions Office will stay in touch with your family to support your transition and start of school.</p>
        <p>If applying for immediate enrollment, the Admissions Office will initiate the internal enrollment processes and will organize your family orientation prior to your first day of school.</p>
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
