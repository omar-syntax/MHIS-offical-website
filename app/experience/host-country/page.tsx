import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/experience/host-country/");

export default function HostCountryRoute() {
  return <MainNavPage href="/experience/host-country/" />;
}
