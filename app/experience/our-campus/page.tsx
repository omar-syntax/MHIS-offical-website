import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/experience/our-campus/");

export default function OurCampusRoute() {
  return <MainNavPage href="/experience/our-campus/" />;
}
