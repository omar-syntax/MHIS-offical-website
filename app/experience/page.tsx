import { ExperiencePage } from "@/components/pages/ExperiencePage";
import { mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/experience/");

export default function ExperienceRoute() {
  return <ExperiencePage />;
}
