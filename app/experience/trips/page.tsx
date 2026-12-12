import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/experience/trips/");

export default function TripsRoute() {
  return <MainNavPage href="/experience/trips/" />;
}
