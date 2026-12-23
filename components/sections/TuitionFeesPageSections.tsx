import Image from "next/image";

import { AccordionSection, type AccordionSectionItem } from "@/components/sections/AccordionSection";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ContentDivider } from "@/components/sections/ContentBlocks";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mediaUrl } from "@/lib/media";

const tuitionFacts = [
  { label: "Published Fee Schedules", value: "Independent School", tone: "green" },
  { label: "Fees correct as of", value: "1 August 2026", tone: "blue" },
  { label: "Revenue source", value: "100% from tuition & fees", tone: "green" },
  { label: "Need current details?", value: "Contact Admissions", tone: "yellow" },
] as const;

const scheduleARows = [
  ["PYP 1 / Pre-K", "89,000"],
  ["PYP 2 / KG 1", "99,000"],
  ["PYP 3 / KG 2", "109,000"],
  ["PYP 4 / Grade 1", "119,000"],
  ["PYP 5 / Grade 2", "129,000"],
  ["PYP 6 / Grade 3", "139,000"],
  ["PYP 7 / Grade 4", "149,000"],
  ["PYP 8 / Grade 5", "159,000"],
  ["MYP 1 / Grade 6", "169,000"],
  ["MYP 2 / Grade 7", "179,000"],
  ["MYP 3 / Grade 8", "189,000"],
  ["MYP 4 / Grade 9", "199,000"],
  ["MYP 5 / Grade 10", "209,000"],
  ["DP 1 / Grade 11", "219,000"],
  ["DP 2 / Grade 12", "229,000"],
] as const;

const scheduleBRows = [
  ["Grade 9", "127,000"],
  ["Grade 10", "127,000"],
  ["Grade 11", "127,000"],
  ["Grade 12", "127,000"],
] as const;

const tuitionIncludes = [
  "Campus facilities and learning spaces",
  "After-school activities and local athletics league participation",
  "Library resources",
  "Technology devices and learning resources",
  "English as an Additional Language (EAL) and mild/moderate learning support",
  "IB exam fees",
  "University and college counseling",
] as const;

const notesItems: readonly AccordionSectionItem[] = [
  {
    id: "additional-expenses",
    title: "Additional Expenses",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Lunch program (optional, as applicable).</li>
        <li>Laptop for Grades 9–12 (family-provided, per school specifications).</li>
        <li>International trips and optional activities.</li>
        <li>PE/sports uniform for Grades 4–12.</li>
      </ul>
    ),
  },
  {
    id: "more-than-two-children",
    title: "Families with More Than Two Children",
    content: (
      <p>Tuition reductions are available for families with more than two enrolled children: 5% for the third child, 10% for the fourth child, and 15% for the fifth child and above (applied to tuition as per school policy).</p>
    ),
  },
  {
    id: "due-dates",
    title: "Tuition and Fees Due Dates",
    content: (
      <p>Tuition and fees are due according to the payment schedule communicated by the Admissions/Finance Office. Please confirm current due dates, installment options, and payment deadlines with MHIS before making arrangements.</p>
    ),
  },
  {
    id: "partial-year",
    title: "Enrollment for Partial Year",
    content: (
      <p>For students enrolling after the start of the academic year, tuition and applicable fees are assessed according to the school’s partial-year enrollment policy. Contact Admissions for the applicable calculation.</p>
    ),
  },
  {
    id: "withdrawals-refunds",
    title: "Withdrawals / Cancellation of Enrollment and Refunds",
    content: (
      <p>Withdrawal and refund requests must be submitted in writing to the school. Refund eligibility and any applicable charges follow MHIS enrollment and finance policies. For guidance, contact <a className="text-brand underline underline-offset-4" href="mailto:info@mhischool.net">info@mhischool.net</a>.</p>
    ),
  },
  {
    id: "making-payments",
    title: "Making Payments",
    content: (
      <p>Payments should be made through the official MHIS payment channels shared by the Finance Office. Please retain proof of payment and confirm receipt with the school.</p>
    ),
  },
  {
    id: "terms-and-fees",
    title: "Explanation of Terms and Fees",
    content: (
      <p>Published tuition covers the core educational program. Some services or activities may carry additional charges depending on grade level, student needs, or optional participation. The Admissions Office can provide a full explanation of applicable fees for your child.</p>
    ),
  },
  {
    id: "faqs",
    title: "Tuition & Fees FAQs",
    content: (
      <p>For the most current answers about tuition, payment plans, discounts, and additional fees, please contact the MHIS Admissions Office at <a className="text-brand underline underline-offset-4" href="mailto:info@mhischool.net">info@mhischool.net</a> or <a className="text-brand underline underline-offset-4" href="tel:+201201500294">+20 120 150 0294</a>.</p>
    ),
  },
];

function FeeTable({ title, rows }: { readonly title: string; readonly rows: readonly (readonly [string, string])[] }) {
  return (
    <div className="tuition-fees-table-wrap">
      <h3 className="tuition-fees-table__title">{title}</h3>
      <table className="tuition-fees-table">
        <thead>
          <tr>
            <th scope="col">{title.includes("Schedule B") ? "Grade" : "Programme / Grade"}</th>
            <th scope="col">Published Annual Fee (EGP)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([grade, fee]) => (
            <tr key={grade}>
              <td>{grade}</td>
              <td>{fee}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TuitionFeesFacts() {
  return (
    <section className="tuition-fees-facts" aria-label="Tuition and fees highlights">
      {tuitionFacts.map((fact) => (
        <article key={fact.label} className={`tuition-fees-fact tuition-fees-fact--${fact.tone}`}>
          <p className="tuition-fees-fact__value">{fact.value}</p>
          <h3 className="tuition-fees-fact__label">{fact.label}</h3>
        </article>
      ))}
    </section>
  );
}

export function TuitionInformationSection() {
  return (
    <section className="tuition-fees-info" aria-labelledby="tuition-information-title">
      <div className="tuition-fees-info__inner">
        <div className="tuition-fees-info__content">
          <SectionHeading id="tuition-information-title">Tuition and Fees</SectionHeading>
          <div className="tuition-fees-info__text">
            <p>Manaret Heliopolis International School is a not-for-profit learning community. Tuition and fees are set to sustain the quality of our educational programs, student services, and campus operations.</p>
            <p>Our investment in educators, learning resources, and facilities supports a safe, engaging environment where students can grow academically, socially, and personally.</p>
          </div>
        </div>
        <div className="tuition-fees-info__media">
          <Image
            src={mediaUrl("/images/students-collaborative-learning.jpg")}
            alt="Students at Manaret Heliopolis International School"
            fill
            sizes="(max-width: 899px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export function TuitionSchedulesSection() {
  return (
    <section className="tuition-fees-schedules" aria-labelledby="tuition-schedules-title">
      <div className="tuition-fees-schedules__header">
        <SectionHeading id="tuition-schedules-title">2026/2027 Tuition and Fees</SectionHeading>
        <p className="tuition-fees-schedules__intro">
          The Manaret Heliopolis International School tuition fees below are published for the 2026/2027 academic year. Fees were correct as of 1 August 2026 and are subject to change. Please contact the Admissions Office for the most current fee schedule, payment terms, and any additional fees.
        </p>
      </div>

      <div className="tuition-fees-schedules__grid">
        <FeeTable title="Schedule A — IB PYP/MYP/DP Structure" rows={scheduleARows} />
        <FeeTable title="Schedule B — Separate Published Grades 9–12 Schedule" rows={scheduleBRows} />
      </div>

      <div className="tuition-fees-schedules__note">
        <p><strong>Important note:</strong> Two published schedules exist for Grades 9–12. Please confirm the applicable schedule, payment terms, and any additional fees directly with the MHIS Admissions Office before making enrollment decisions.</p>
        <p>
          Admissions: <a className="text-brand underline underline-offset-4" href="mailto:info@mhischool.net">info@mhischool.net</a>
          {" "}|{" "}
          <a className="text-brand underline underline-offset-4" href="tel:+201201500294">+20 120 150 0294</a>
        </p>
      </div>
    </section>
  );
}

export function TuitionIncludesSection() {
  return (
    <section className="tuition-fees-includes" aria-labelledby="tuition-includes-title">
      <div className="tuition-fees-includes__inner">
        <div className="tuition-fees-includes__content">
          <SectionHeading id="tuition-includes-title">Tuition Includes</SectionHeading>
          <ul className="tuition-fees-includes__list">
            {tuitionIncludes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="tuition-fees-includes__cta">
            <ArrowLink href="/join/admissions/">Admissions</ArrowLink>
          </div>
        </div>
        <div className="tuition-fees-includes__media">
          <Image
            src={mediaUrl("/images/mhis-campus-exterior.jpg")}
            alt="MHIS students on campus"
            fill
            sizes="(max-width: 899px) 100vw, 55vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export function TuitionNotesSection() {
  return (
    <section className="tuition-fees-notes" aria-labelledby="tuition-notes-title">
      <SectionHeading id="tuition-notes-title">Tuition and Fees Notes</SectionHeading>
      <AccordionSection
        items={notesItems}
        ariaLabel="Tuition and fees notes"
        idPrefix="tuition-fees-notes"
        className="mt-6"
      />
    </section>
  );
}

export function TuitionFeesDivider({ color }: { readonly color: "green" | "yellow" | "red" }) {
  const colorClass =
    color === "yellow" ? "admissions-divider--yellow" : color === "red" ? "admissions-divider--red" : "";

  return <ContentDivider className={`admissions-divider tuition-fees-divider ${colorClass}`.trim()} />;
}

