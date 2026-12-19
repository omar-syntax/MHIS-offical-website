import { HostCountryPage } from "@/components/pages/HostCountryPage";
import { mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/experience/host-country/");

export default function HostCountryRoute() {
  return <HostCountryPage />;
}
