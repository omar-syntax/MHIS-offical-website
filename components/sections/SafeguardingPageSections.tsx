"use client";

import { useState } from "react";

const safeguardingPanels = [
  {
    id: "abuse-response",
    title: "Rigorous Approach to Suspected Abuse",
    content: (
      <p>
        Abuse of any form—physical, emotional, neglect, or sexual—can cause trauma and harm that may last a lifetime. At MHIS, all reported incidents are treated with the highest seriousness and managed with professional care, sensitivity, and confidentiality.
      </p>
    ),
  },
  {
    id: "community-education",
    title: "Comprehensive Community Education",
    content: (
      <>
        <p>All MHIS employees and contracted vendors complete regular safeguarding training. Students receive age-appropriate education about personal safety, recognizing warning signs, and reporting concerns to trusted adults.</p>
        <p>Families also receive opportunities to learn about safeguarding so the whole community shares responsibility for child safety.</p>
      </>
    ),
  },
  {
    id: "safe-recruitment",
    title: "Safe Recruitment",
    content: (
      <p>
        MHIS uses strict recruitment procedures. Staff members and contracted vendors are vetted through background checks, references, and credential verification before joining the school community.
      </p>
    ),
  },
  {
    id: "reporting-channels",
    title: "Clear Reporting Channels",
    content: (
      <p>
        MHIS provides clear channels for students, parents, and staff to raise safeguarding concerns. Concerns can be shared with school leaders, counselors, the safeguarding team, or through the confidential reporting form.
      </p>
    ),
  },
  {
    id: "campus-safety",
    title: "Campus Safety",
    content: (
      <p>
        Staff, parents, volunteers, and visitors review and sign the code of conduct each year. All members of the school community must wear visible identification badges while on campus.
      </p>
    ),
  },
] as const;

export function SafeguardingPractices() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="safeguarding-practices" aria-labelledby="safeguarding-practices-title">
      <h2 id="safeguarding-practices-title" className="safeguarding-practices__title">
        Key Safeguarding Practices
      </h2>
      {safeguardingPanels.map((panel, index) => {
        const isOpen = openIndex === index;

        return (
          <article key={panel.id} className={`accordion-panel ${isOpen ? "is-open" : ""}`}>
            <h3 className="accordion-heading">
              <button
                className="accordion-trigger"
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel.id}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                {panel.title}
              </button>
            </h3>
            <div id={panel.id} className="accordion-content" hidden={!isOpen}>
              {panel.content}
            </div>
          </article>
        );
      })}
    </section>
  );
}
