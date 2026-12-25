import Image from "next/image";

import { AccordionSection, type AccordionSectionItem } from "@/components/sections/AccordionSection";
import { FeaturedImageAccordion, type FeaturedImageAccordionItem } from "@/components/sections/FeaturedImageAccordion";
import { FeaturedTitle } from "@/components/sections/FeaturedTitle";
import { mediaUrl } from "@/lib/media";

const hostCountryItems: readonly FeaturedImageAccordionItem[] = [
  { id: "egypt", label: "Egypt in daily life", description: <p>MHIS is rooted in Cairo and proudly welcomes families from Egypt and around the world.</p>, image: mediaUrl("/images/school-community-event.jpg"), variant: "yellow" },
  { id: "curriculum", label: "Egypt in the curriculum", description: <p>Students explore Egyptian history, geography, culture, and community as part of classroom learning.</p>, image: mediaUrl("/images/elementary-blocks-learning.jpg"), variant: "yellow" },
  { id: "community", label: "Community connection", description: <p>School events, service learning, and family engagement help students connect with their host country.</p>, image: mediaUrl("/images/students-community-heart-activity.jpg"), href: "/learn/service-learning/", actionLabel: <>Discover<br />More</>, variant: "yellow" },
  { id: "family", label: "Living in Cairo", description: <p>Families at MHIS enjoy the culture, history, and everyday life of Cairo while being part of a close school community.</p>, image: mediaUrl("/images/family-sports-bench.jpg"), variant: "yellow" },
];

const helpfulWebsiteItems: readonly AccordionSectionItem[] = [
  { id: "life-in-cairo", title: "Life in Cairo", content: <ul><li>School families can connect through local community events and school communications.</li><li>Students learn about Egypt through trips, projects, and classroom study.</li><li>MHIS families can contact the school office for practical information.</li></ul> },
  { id: "visit", title: "Visiting the city", content: <p>Cairo offers history, museums, parks, food, and culture for families exploring the city.</p> },
];

export function HostCountryTitle() { return <FeaturedTitle title="Egypt" subtitle="Our Host Country" titleId="host-country-title" className="host-country-title" />; }
export function HostCountryAccordion() { return <FeaturedImageAccordion items={hostCountryItems} ariaLabel="host-country-topics" showHeading={false} className="host-country-featured-accordion" />; }
export function HostCountryRule() { return <div className="host-country-rule mx-auto w-[min(calc(100%-40px),1180px)]" aria-hidden="true"><span className="horizontal-rule-green">&nbsp;</span></div>; }
export function CairoGuide() { return <section className="host-country-guide mx-auto w-[min(calc(100%-40px),1180px)]" aria-labelledby="cairo-guide-title"><figure className="host-country-guide__media"><Image src={mediaUrl("/images/mhis-campus-exterior.jpg")} alt="Cairo city and community life" fill sizes="(min-width: 751px) 33vw, 100vw" className="object-cover object-center" /></figure><div className="host-country-guide__card"><h2 id="cairo-guide-title">Welcome to Cairo Guide</h2><p>The MHIS community shares practical information and recommendations through school communications and parent networks. Please contact the school office for guidance.</p></div></section>; }
export function HelpfulWebsites() { return <section className="host-country-helpful mx-auto w-[min(calc(100%-40px),1180px)]" aria-label="Helpful websites"><AccordionSection items={helpfulWebsiteItems} ariaLabel="Helpful Websites" idPrefix="helpful-websites" defaultOpenId={null} /></section>; }
