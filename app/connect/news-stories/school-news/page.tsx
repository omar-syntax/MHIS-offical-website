import type { Metadata } from "next";

import { NewsStoriesPage } from "@/components/pages/NewsStoriesPage";

export const metadata: Metadata = { title: "School News" };

export default function SchoolNewsRoute() { return <NewsStoriesPage />; }
