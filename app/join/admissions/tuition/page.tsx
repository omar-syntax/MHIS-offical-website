import type { Metadata } from "next";

import { TuitionFeesPage } from "@/components/pages/TuitionFeesPage";

export const metadata: Metadata = {
  title: "Tuition and Fees",
  description: "Tuition and fees information for Manaret Heliopolis International School, including published schedules, inclusions, and key notes for families.",
};

export default function TuitionRoute() {
  return <TuitionFeesPage />;
}
