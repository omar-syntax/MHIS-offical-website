import Image from "next/image";
import type { ReactNode } from "react";

import { ImageHeroSlideshow } from "@/components/sections/ImageHeroSlideshow";
import { RelatedLinksGrid } from "@/components/sections/RelatedLinksGrid";
type IbDividerTone = "yellow" | "green" | "red";

type IbDividerProps = {
  readonly tone: IbDividerTone;
};

type IbProgramSectionProps = {
  readonly title: string;
  readonly paragraphs: ReactNode;
  readonly modelTitle: string;
  readonly modelTone: "yellow" | "green" | "red" | "blue";
  readonly modelContent: ReactNode;
  readonly diagram: string;
  readonly diagramAlt: string;
};

const dividerLineClasses: Record<IbDividerTone, string> = {
  yellow: "before:bg-[#f1c40f] after:bg-[#f1c40f]",
  green: "before:bg-[#27ae60] after:bg-[#27ae60]",
  red: "before:bg-[#d63d3d] after:bg-[#d63d3d]",
};

const modelHeadingClasses: Record<IbProgramSectionProps["modelTone"], string> = {
  yellow: "text-[#f1c40f]",
  green: "text-[#27ae60]",
  red: "text-[#d63d3d]",
  blue: "text-[#2980b9]",
};

export function IbDivider({ tone }: IbDividerProps) {
  return (
    <div
      className={`relative mx-auto h-[30px] w-[min(1180px,90%)] bg-[url('/assets/intro-diamond-ornament.svg')] bg-center bg-[length:30px_30px] bg-no-repeat before:absolute before:right-[calc(50%_+_25px)] before:top-1/2 before:h-px before:w-[calc(50%_-_25px)] before:content-[''] after:absolute after:left-[calc(50%_+_25px)] after:top-1/2 after:h-px after:w-[calc(50%_-_25px)] after:content-[''] ${dividerLineClasses[tone]}`}
      aria-hidden="true"
    />
  );
}

export function IbLogo({ src, alt }: { readonly src: string; readonly alt: string }) {
  return (
    <div className="my-14 flex justify-center px-5">
      <Image src={src} alt={alt} width={310} height={130} className="h-auto w-[min(310px,80%)]" />
    </div>
  );
}

export function IbProgramSection({
  title,
  paragraphs,
  modelTitle,
  modelTone,
  modelContent,
  diagram,
  diagramAlt,
}: IbProgramSectionProps) {
  return (
    <section className="mx-auto my-[70px] w-[min(1180px,90%)] text-ink max-[800px]:my-[55px]" aria-labelledby={`${modelTitle.toLowerCase().replaceAll(" ", "-")}-section-title`}>
      <h2
        id={`${modelTitle.toLowerCase().replaceAll(" ", "-")}-section-title`}
        className="mb-6 font-display text-[clamp(34px,4vw,52px)] font-bold leading-[1.1]"
      >
        {title}
      </h2>

      <div className="space-y-5 text-[18px] leading-[1.75] max-[800px]:text-[16px] max-[800px]:leading-[1.7]">
        {paragraphs}
      </div>

      <div className="mt-[60px] grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-[50px] max-[800px]:mt-10 max-[800px]:grid-cols-1 max-[800px]:gap-[25px]">
        <div className="text-[18px] leading-[1.75] max-[800px]:text-[16px] max-[800px]:leading-[1.7]">
          <h3 className={`mb-[22px] font-display text-[30px] font-normal ${modelHeadingClasses[modelTone]}`}>
            {modelTitle}
          </h3>
          <div className="space-y-[22px]">{modelContent}</div>
        </div>

        <div className="flex justify-center">
          <Image src={diagram} alt={diagramAlt} width={442} height={442} className="h-auto w-full max-w-[442px]" />
        </div>
      </div>
    </section>
  );
}

export function IbHero({ image }: { readonly image: string }) {
  return (
    <ImageHeroSlideshow
      slides={[{ image, alt: "International Baccalaureate learning at MHIS" }]}
      ariaLabel="International Baccalaureate learning at MHIS"
      showControls={false}
      showArrows={false}
      fullViewport={false}
      staticAspectRatio={2.057}
    />
  );
}

export function IbIntroduction() {
  return (
    <section className="mx-auto mt-[55px] w-[min(1180px,90%)] text-ink max-[800px]:mt-10" aria-labelledby="ib-introduction-title">
      <h1 id="ib-introduction-title" className="mb-6 font-display text-[clamp(34px,4vw,52px)] font-bold leading-[1.1]">
        International Baccalaureate (IB) World School
      </h1>
      <p className="max-w-[1050px] text-[18px] leading-[1.75] max-[800px]:text-[16px] max-[800px]:leading-[1.7]">
        The Manaret Heliopolis International School is an authorized{" "}
        <a
          href="https://www.ibo.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline decoration-brand underline-offset-[3px] transition-colors duration-fast hover:text-ink focus-visible:text-ink"
        >
          IB World School
        </a>
        . These are schools that share a common philosophy: a commitment to high quality, challenging, international education that MHIS believes is important for our students. We offer IB programs in each of our three school sections: Elementary, Middle, and High School.
      </p>
    </section>
  );
}

export function IbFinalLinks() {
  return (
    <RelatedLinksGrid
      items={[
        { href: "/join/admissions/", label: "Admissions", variant: "yellow" },
        { href: "/join/careers/", label: "Careers", variant: "green" },
        { href: "/explore/our-school/", label: "Our School", variant: "yellow" },
      ]}
      ariaLabel="International Baccalaureate navigation"
      className="mx-auto my-[100px] w-[min(1000px,90%)] max-[700px]:my-[70px]"
    />
  );
}

export function IbProgrammes() {
  return (
    <>
      <IbLogo src="/images/ib-world-school-logo.png" alt="International Baccalaureate World School" />

      <IbProgramSection
        title="Primary Years Programme"
        modelTitle="PYP Model"
        modelTone="yellow"
        diagram="/images/ib-pyp-programme-logo.png"
        diagramAlt="Primary Years Programme model"
        paragraphs={
          <>
            <p>
              The Primary Years Program (PYP), from the{" "}
              <a href="https://www.ibo.org/en/programmes/primary-years-programme/" target="_blank" rel="noopener noreferrer" className="text-brand underline decoration-brand underline-offset-[3px]">
                International Baccalaureate Organization
              </a>
              , prepares students to become active, caring, lifelong learners who demonstrate respect for themselves and others and have the capacity to participate in the world around them. It focuses on the development of the whole child as an inquirer, both within and beyond the classroom.
            </p>
            <p>The PYP curriculum contains three key components, which explain how students learn, how educators teach, and the principles and practice of effective assessment within the program.</p>
          </>
        }
        modelContent={
          <>
            <p>The PYP curriculum framework empowers students to inquire and take ownership of their learning process. It prioritizes people and their relationships to build a strong learning community.</p>
            <p>By learning through inquiry and reflecting on their own learning, PYP students develop knowledge, conceptual understandings, skills, and the attributes of the IB Learner Profile.</p>
          </>
        }
      />

      <IbDivider tone="yellow" />

      <IbProgramSection
        title="Middle Years Programme"
        modelTitle="MYP Model"
        modelTone="green"
        diagram="/images/ib-myp-programme-logo.png"
        diagramAlt="Middle Years Programme model"
        paragraphs={
          <>
            <p>MHIS offers the MYP in Middle School, Grades 6–8, and High School, Grades 9–10.</p>
            <p>The MYP is a five-year program, which runs from Grade 6 to 10. These years represent unique stages in learning and social-emotional development. At MHIS, we cater to the learning needs of both the Middle and High School age groups while maintaining a collaborative, aligned program. Students who complete the MYP are well-prepared to undertake the pathway of their choice for Grades 11 and 12.</p>
            <p>
              Find out more about the{" "}
              <a href="https://www.ibo.org/programmes/middle-years-programme/what-is-the-myp/" target="_blank" rel="noopener noreferrer" className="text-brand underline decoration-brand underline-offset-[3px]">MYP</a>.
            </p>
          </>
        }
        modelContent={
          <>
            <p>The MYP curriculum framework comprises eight subject groups, providing a broad and balanced education for early adolescents.</p>
            <p>The MYP requires at least 50 hours of teaching time for each subject group in each year of the program. In the final two years, subject-group flexibility allows students to meet local requirements and personal learning goals.</p>
            <p>
              Read about the{" "}
              <a href="https://www.ibo.org/programmes/middle-years-programme/curriculum/" target="_blank" rel="noopener noreferrer" className="text-brand underline decoration-brand underline-offset-[3px]">MYP curriculum</a>.
            </p>
          </>
        }
      />

      <IbDivider tone="green" />
      <IbLogo src="/images/ib-dp-programme-logo.png" alt="International Baccalaureate Diploma Programme" />

      <IbProgramSection
        title="Diploma Programme"
        modelTitle="DP Model"
        modelTone="red"
        diagram="/images/ib-dp-programme-logo.png"
        diagramAlt="Diploma Programme model"
        paragraphs={
          <p>
            MHIS has been authorized to offer the IB Diploma since 1982. The philosophy and mission of MHIS align closely with the{" "}
            <a href="https://ibo.org/programmes/diploma-programme/" target="_blank" rel="noopener noreferrer" className="text-brand underline decoration-brand underline-offset-[3px]">IB Diploma Programme</a>. The program challenges students in their pre-university learning in Grades 11–12 and develops breadth and depth of knowledge.
          </p>
        }
        modelContent={
          <>
            <p>The Diploma Programme curriculum framework is made up of six subject groups and the DP Core, comprising Theory of Knowledge, Creativity, Activity, Service, and the Extended Essay.</p>
            <p>Through the DP Core, students reflect on the nature of knowledge, complete independent research, and undertake a project that often involves community service.</p>
            <p>
              Read more about the{" "}
              <a href="https://ibo.org/programmes/diploma-programme/curriculum/" target="_blank" rel="noopener noreferrer" className="text-brand underline decoration-brand underline-offset-[3px]">Diploma Programme</a>.
            </p>
          </>
        }
      />

      <IbDivider tone="red" />

      <IbProgramSection
        title="Career-related Programme"
        modelTitle="CP Model"
        modelTone="blue"
        diagram="/images/partners/IB-Continuum-logo-no-Career.png"
        diagramAlt="Career-related Programme model"
        paragraphs={
          <>
            <p>MHIS also offers the Career-related Programme to students in Grades 11–12.</p>
            <p>
              The{" "}
              <a href="https://ibo.org/programmes/career-related-programme/what-is-the-cp/" target="_blank" rel="noopener noreferrer" className="text-brand underline decoration-brand underline-offset-[3px]">Career-related Programme</a>{" "}
              provides a flexible educational framework that responds to the needs, backgrounds, and contexts of students. Students engage with rigorous study that interests them while gaining transferable and lifelong skills.
            </p>
            <p>The CP combines internationally recognized courses from the IB Diploma Programme with a unique CP Core and an approved career-related study.</p>
          </>
        }
        modelContent={
          <>
            <p>CP students undertake a minimum of two IB Diploma Programme courses, a core consisting of four components, and a career-related study.</p>
            <p>DP courses provide the theoretical underpinning and academic rigor. The career-related study provides practical, real-world approaches to learning, while the CP Core develops skills required for lifelong learning.</p>
          </>
        }
      />
    </>
  );
}
