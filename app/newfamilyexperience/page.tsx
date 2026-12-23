import type { Metadata } from "next";

import { NewFamilyExperiencePage } from "@/components/pages/NewFamilyExperiencePage";

export const metadata: Metadata = {
  title: "New Family Experience",
  description: "A welcome hub for new MHIS families with orientation resources, checklists, contacts, and key information for a smooth transition.",
};

export default function NewFamilyExperienceRoute() {
  return <NewFamilyExperiencePage />;
}
