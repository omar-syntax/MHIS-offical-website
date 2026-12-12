import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/connect/");

export default function ConnectRoute() {
  return <MainNavPage href="/connect/" />;
}
