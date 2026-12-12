"use client";

import Image from "next/image";
import { useState } from "react";
import { mediaUrl } from "@/lib/media";

const governancePanels = [
  {
    id: "association-membership",
    title: "Association General Membership",
    content: (
      <p>
        The MHIS Association consists of all parents or guardians whose children are enrolled in the school, as well as all members of staff on an annual professional contract or on a permanent teaching assistant contract.
      </p>
    ),
  },
  {
    id: "board-organization",
    title: "Board Organization",
    content: (
      <>
        <p>The MHIS Board governs as a group and by majority vote. Board members do not have individual authority to act or make decisions on matters that are the responsibility of the Board.</p>
        <p>The Board has a leadership team:</p>
        <ul>
          <li><strong>Board Chair:</strong> Éric Huberdeau</li>
          <li><strong>Board Vice Chair:</strong> Hanania Negede</li>
          <li><strong>Board Treasurer:</strong> Rudy Muller</li>
          <li><strong>Board Secretary:</strong> Nathan Woods</li>
        </ul>
        <p>The Board has formed committees specializing in specific areas. These committees develop proposals and recommendations for approval by the full Board.</p>
        <ol>
          <li><strong>Finance Committee:</strong> Works with the school’s finance team on financial management, budgets, audit readiness, and risk management.</li>
          <li><strong>Governance Committee:</strong> Works on governance, policy, the Head of School evaluation process, Association elections, and Board nominations.</li>
        </ol>
      </>
    ),
  },
  {
    id: "task-forces",
    title: "Task Forces: what they are and how they are used",
    content: (
      <>
        <p>A committee may create a task force when it needs additional help or stakeholder input. A task force completes a defined short-term project and may include Association members, community members, external advisors, or consultants.</p>
        <p>Anyone interested in joining a future task force can email <a href="mailto:info@mhischool.net">info@mhischool.net</a> and explain what they would like to support.</p>
        <p>Task-force work is reviewed by the relevant committee. Any resulting recommendation is presented to the Board for a decision.</p>
      </>
    ),
  },
  {
    id: "feedback-process",
    title: "Feedback and Grievance Process",
    content: (
      <>
        <p>Parents should first speak with the teacher regarding concerns about their child’s education. If the issue is not resolved, the next step is the school principal, followed by the Head of School.</p>
        <p>Concerns about school operations should be directed to the appropriate principal or the Head of School. The main office can help identify the correct contact.</p>
        <p>If the concern remains unresolved after this sequence, it may be brought to the Board.</p>
        <p>Concerns about the Board itself should be sent to the Board Chair at <a href="mailto:info@mhischool.net">info@mhischool.net</a>.</p>
      </>
    ),
  },
] as const;

export function GovernanceOverview() {
  return (
    <section className="governance-overview" aria-labelledby="governance-documents-title">
      <div className="governance-overview__text">
        <p>
          MHIS governance information will be published here once confirmed by the school. For inquiries, please contact <a href="mailto:admin@mhischool.net">admin@mhischool.net</a>.
        </p>
        <p>
          The MHIS Board of Governors is a mix of appointed and elected members. There are nine members, including six board-appointed members, two members elected by the MHIS Association, and one representative of the US Embassy. All members serve terms of two years.
        </p>
        <p>
          The Board is the steward of the Mission, Vision, and Strategic Plan of MHIS, as well as its fiduciary oversight. The Board assigns operational authority to the Head of School, whom they contract, support, and assess.
        </p>
        <p>The Board of Governors&apos; Policy and Handbook sets the guidelines for all operational procedures.</p>
      </div>

      <aside className="governance-overview__aside">
        <h2 id="governance-documents-title">Documents</h2>
        <ul className="governance-documents">
          <li>
            <span>MHIS Statutes &amp; Bylaws </span>
            <a href="/assets/docs/0435bbb89bce73.pdf" target="_blank" rel="noopener noreferrer">here</a>
          </li>
          <li>
            <span>MHIS Board of Governors </span>
            <a href="/assets/docs/d59f762b2dbb94.pdf" target="_blank" rel="noopener noreferrer">Policy Manual</a>
          </li>
        </ul>
        <p>
          If you have questions or concerns for the Board, please email <a href="mailto:info@mhischool.net">info@mhischool.net</a>. This email is managed by the Board Chair.
        </p>
        <Image className="governance-board-photo" src={mediaUrl("/images/early-years-group-activity.jpg")} alt="MHIS Board of Governors" width={900} height={600} sizes="(min-width: 800px) 33vw, 100vw" />
      </aside>
    </section>
  );
}

export function GovernanceAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="governance-accordion" aria-label="Governance information">
      {governancePanels.map((panel, index) => {
        const isOpen = openIndex === index;

        return (
          <article key={panel.id} className={`accordion-panel ${isOpen ? "is-open" : ""}`}>
            <h2 className="accordion-heading">
              <button
                className="accordion-trigger"
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel.id}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                {panel.title}
              </button>
            </h2>
            <div id={panel.id} className="accordion-content" hidden={!isOpen}>
              {panel.content}
            </div>
          </article>
        );
      })}
    </section>
  );
}
