import type { Metadata } from "next";

import { ParentPortalPage } from "@/components/pages/ParentPortalPage";

export const metadata: Metadata = {
  title: "Parent Portal",
  description: "Information headquarters for MHIS families — resources, contacts, news, and key links.",
};

export default function ParentPortalRoute() {
  return <ParentPortalPage />;
}
