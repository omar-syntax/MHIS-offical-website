import type { Metadata } from "next";

import { NewsStoriesPage } from "@/components/pages/NewsStoriesPage";

export const metadata: Metadata = {
  title: "School News",
  description: "Stories, achievements, and moments from across the MHIS community.",
};

export default function SchoolNewsRoute() {
  return <NewsStoriesPage />;
}
