import { ConnectPage } from "@/components/pages/ConnectPage";
import { mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/connect/");

export default function ConnectRoute() {
  return <ConnectPage />;
}
