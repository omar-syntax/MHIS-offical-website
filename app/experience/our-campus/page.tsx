import { OurCampusPage } from "@/components/pages/OurCampusPage";
import { mainNavMetadata } from "@/components/pages/MainNavPage";
export const metadata = mainNavMetadata("/experience/our-campus/");

export default function OurCampusRoute() {
  return <OurCampusPage />;
}
