import { TripsPage } from "@/components/pages/TripsPage";
import { mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/experience/trips/");

export default function TripsRoute() {
  return <TripsPage />;
}
