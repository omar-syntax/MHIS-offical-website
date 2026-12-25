"use client";

import { ResponsiveContentTabs, type ResponsiveContentTabItem } from "@/components/sections/ResponsiveContentTabs";
import { DiamondButton } from "@/components/ui/DiamondButton";

const supportPanels: readonly ResponsiveContentTabItem[] = [
  { id: "who", title: "Who Are We", content: <><p>MHIS student support services help students learn, belong, and grow across the school.</p><ul><li>Learning support</li><li>English language support</li><li>Counseling and wellbeing</li><li>Collaborative classroom support</li></ul></> },
  { id: "what", title: "What Do We Do", content: <><p>We work with teachers and families to provide appropriate support, review student needs, and encourage progress.</p><ul><li>Tiered support in classrooms</li><li>Targeted intervention</li><li>Individual planning where needed</li></ul></> },
  { id: "commitment", title: "Our Commitment", content: <p>MHIS is committed to inclusive, responsible support that is clear, caring, and realistic.</p> },
  { id: "support", title: "Support", content: <><p>If you have questions about student support, please contact <a href="mailto:info@mhischool.net">info@mhischool.net</a>.</p><p>Our goal is to help every learner participate and succeed.</p></> },
];

export function StudentSupportTabs() { return <ResponsiveContentTabs title="Student Support Services information" items={supportPanels} ariaLabel="Student Support Services" contentClassName="support-content max-w-[70ch] font-ui text-base leading-[1.75] text-ink [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_li]:mb-3 [&_p]:mb-5 [&_p:last-child]:mb-0 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6" />; }
export function StudentSupportIntro() { return <section className="mx-auto mt-16 w-[min(calc(100%-40px),1180px)] min-[800px]:mt-20" aria-labelledby="support-intro-title"><h1 id="support-intro-title" className="sr-only">Student Support Services</h1><p className="mx-auto max-w-[68rem] font-ui text-lg leading-[1.75] text-ink">MHIS is committed to an inclusive environment that supports each student&apos;s learning, wellbeing, and belonging.</p></section>; }
export function StudentSupportFinalLinks() { const links = [{ label: "Admissions", href: "/join/admissions/", variant: "yellow" as const }, { label: "Careers", href: "/join/careers/", variant: "green" as const }, { label: "Our School", href: "/explore/our-school/", variant: "yellow" as const }]; return <nav className="mx-auto mb-24 mt-20 grid w-[min(calc(100%-40px),1000px)] grid-cols-1 justify-items-center gap-8 min-[700px]:grid-cols-3 min-[700px]:gap-10" aria-label="More MHIS information">{links.map((link) => <DiamondButton key={link.href} href={link.href} variant={link.variant} ariaLabel={link.label}>{link.label}</DiamondButton>)}</nav>; }
