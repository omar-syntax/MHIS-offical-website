import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/experience/");

export default function ExperienceRoute() {
  return <MainNavPage href="/experience/" />;
}
