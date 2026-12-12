import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/experience/activities/");

export default function ActivitiesRoute() {
  return <MainNavPage href="/experience/activities/" />;
}
