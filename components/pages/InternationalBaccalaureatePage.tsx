import Image from "next/image";

import { BreadcrumbNavigation } from "@/components/layout/BreadcrumbNavigation";
import { SecondaryNavigation } from "@/components/layout/SecondaryNavigation";
import { IbDivider, IbLogo, IbProgramSection } from "@/components/sections/InternationalBaccalaureatePageSections";
import { DiamondButton } from "@/components/ui/DiamondButton";
import { siteNavigation } from "@/lib/navigation";
import { mediaUrl } from "@/lib/media";

const learnNavigation = siteNavigation.find((item) => item.href === "/learn/");
const secondaryItems = learnNavigation?.children ?? [];

export function InternationalBaccalaureatePage() {
  return (
    <main id="main-content" className="bg-surface text-ink">
      <SecondaryNavigation items={secondaryItems} label="Learn section navigation" />
      <BreadcrumbNavigation items={[{ label: "Learn", href: "/learn/" }, { label: "International Baccalaureate" }]} />

      <div className="pb-16">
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

        <section className="relative mx-auto mt-[55px] aspect-[2.057] min-h-[280px] w-[min(1180px,90%)] overflow-hidden bg-ink" aria-label="International Baccalaureate learning at MHIS">
          <Image
            src={mediaUrl("/images/elementary-ball-pit-play.jpg")}
            alt="International Baccalaureate learning at MHIS"
            fill
            sizes="(max-width: 1180px) 90vw, 1180px"
            className="object-cover object-center"
          />
        </section>

        <IbLogo src={mediaUrl("/images/ib-world-school-logo.png")} alt="International Baccalaureate World School" />

        <IbProgramSection
          title="Primary Years Programme"
          modelTitle="PYP Model"
          modelTone="yellow"
          diagram={mediaUrl("/images/ib-pyp-programme-logo.png")}
          diagramAlt="Primary Years Programme model"
          paragraphs={
            <>
              <p>
                The Primary Years Program (PYP), from the{" "}
                <a
                  href="https://www.ibo.org/en/programmes/primary-years-programme/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline decoration-brand underline-offset-[3px]"
                >
                  International Baccalaureate Organization
                </a>
                , prepares students to become active, caring, lifelong learners who demonstrate respect for themselves and others and have the capacity to participate in the world around them. It focuses on the development of the whole child as an inquirer, both within and beyond the classroom.
              </p>
              <p>
                The PYP curriculum contains three key components, which explain how students learn, how educators teach, and the principles and practice of effective assessment within the program.
              </p>
            </>
          }
          modelContent={
            <>
              <p>
                The PYP curriculum framework empowers students to inquire and take ownership of their learning process. It prioritizes people and their relationships to build a strong learning community.
              </p>
              <p>
                By learning through inquiry and reflecting on their own learning, PYP students develop knowledge, conceptual understandings, skills, and the attributes of the IB Learner Profile.
              </p>
            </>
          }
        />

        <IbDivider tone="yellow" />

        <IbProgramSection
          title="Middle Years Programme"
          modelTitle="MYP Model"
          modelTone="green"
          diagram={mediaUrl("/images/ib-myp-programme-logo.png")}
          diagramAlt="Middle Years Programme model"
          paragraphs={
            <>
              <p>MHIS offers the MYP in Middle School, Grades 6–8, and High School, Grades 9–10.</p>
              <p>
                The MYP is a five-year program, which runs from Grade 6 to 10. These years represent unique stages in learning and social-emotional development. At MHIS, we cater to the learning needs of both the Middle and High School age groups while maintaining a collaborative, aligned program. Students who complete the MYP are well-prepared to undertake the pathway of their choice for Grades 11 and 12.
              </p>
              <p>
                Find out more about the{" "}
                <a
                  href="https://www.ibo.org/programmes/middle-years-programme/what-is-the-myp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline decoration-brand underline-offset-[3px]"
                >
                  MYP
                </a>
                .
              </p>
            </>
          }
          modelContent={
            <>
              <p>
                The MYP curriculum framework comprises eight subject groups, providing a broad and balanced education for early adolescents.
              </p>
              <p>
                The MYP requires at least 50 hours of teaching time for each subject group in each year of the program. In the final two years, subject-group flexibility allows students to meet local requirements and personal learning goals.
              </p>
              <p>
                Read about the{" "}
                <a
                  href="https://www.ibo.org/programmes/middle-years-programme/curriculum/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline decoration-brand underline-offset-[3px]"
                >
                  MYP curriculum
                </a>
                .
              </p>
            </>
          }
        />

        <IbDivider tone="green" />
        <IbLogo src={mediaUrl("/images/ib-dp-programme-logo.png")} alt="International Baccalaureate Diploma Programme" />

        <IbProgramSection
          title="Diploma Programme"
          modelTitle="DP Model"
          modelTone="red"
          diagram={mediaUrl("/images/ib-dp-programme-logo.png")}
          diagramAlt="Diploma Programme model"
          paragraphs={
            <p>
              MHIS has been authorized to offer the IB Diploma since 1982. The philosophy and mission of MHIS align closely with the{" "}
              <a
                href="https://ibo.org/programmes/diploma-programme/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline decoration-brand underline-offset-[3px]"
              >
                IB Diploma Programme
              </a>
              . The program challenges students in their pre-university learning in Grades 11–12 and develops breadth and depth of knowledge.
            </p>
          }
          modelContent={
            <>
              <p>
                The Diploma Programme curriculum framework is made up of six subject groups and the DP Core, comprising Theory of Knowledge, Creativity, Activity, Service, and the Extended Essay.
              </p>
              <p>
                Through the DP Core, students reflect on the nature of knowledge, complete independent research, and undertake a project that often involves community service.
              </p>
              <p>
                Read more about the{" "}
                <a
                  href="https://ibo.org/programmes/diploma-programme/curriculum/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline decoration-brand underline-offset-[3px]"
                >
                  Diploma Programme
                </a>
                .
              </p>
            </>
          }
        />

        <IbDivider tone="red" />

        <IbProgramSection
          title="Career-related Programme"
          modelTitle="CP Model"
          modelTone="blue"
          diagram={mediaUrl("/images/partners/IB-Continuum-logo-no-Career.png")}
          diagramAlt="Career-related Programme model"
          paragraphs={
            <>
              <p>MHIS also offers the Career-related Programme to students in Grades 11–12.</p>
              <p>
                The{" "}
                <a
                  href="https://ibo.org/programmes/career-related-programme/what-is-the-cp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline decoration-brand underline-offset-[3px]"
                >
                  Career-related Programme
                </a>{" "}
                provides a flexible educational framework that responds to the needs, backgrounds, and contexts of students. Students engage with rigorous study that interests them while gaining transferable and lifelong skills.
              </p>
              <p>
                The CP combines internationally recognized courses from the IB Diploma Programme with a unique CP Core and an approved career-related study.
              </p>
            </>
          }
          modelContent={
            <>
              <p>CP students undertake a minimum of two IB Diploma Programme courses, a core consisting of four components, and a career-related study.</p>
              <p>DP courses provide the theoretical underpinning and academic rigor. The career-related study provides practical, real-world approaches to learning, while the CP Core develops skills required for lifelong learning.</p>
            </>
          }
        />

        <section className="mx-auto my-[100px] grid w-[min(1000px,90%)] grid-cols-3 justify-items-center gap-10 max-[700px]:my-[70px] max-[700px]:grid-cols-1 max-[700px]:gap-[30px]" aria-label="International Baccalaureate navigation">
          <DiamondButton href="/join/admissions/" variant="yellow">Admissions</DiamondButton>
          <DiamondButton href="/rockstar/" variant="green">Careers</DiamondButton>
          <DiamondButton href="/explore/our-school/" variant="yellow">Our School</DiamondButton>
        </section>
      </div>
    </main>
  );
}
