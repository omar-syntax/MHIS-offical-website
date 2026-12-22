import type { Metadata } from "next";

import { SocialMediaPage } from "@/components/pages/SocialMediaPage";

export const metadata: Metadata = {
  title: "Social Media",
  description: "Follow MHIS on social media for news, photos, and updates from our school community.",
};

export default function SocialMediaRoute() {
  return <SocialMediaPage />;
}
