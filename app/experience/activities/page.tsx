import { ActivitiesPage } from "@/components/pages/ActivitiesPage";
import { mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/experience/activities/");

export default function ActivitiesRoute() {
  return <ActivitiesPage />;
}
