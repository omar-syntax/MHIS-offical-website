import { ParentCommunityPage } from "@/components/pages/ParentCommunityPage";
import { mainNavMetadata } from "@/components/pages/MainNavPage";
export const metadata = mainNavMetadata("/experience/parent-community/");

export default function ParentCommunityRoute() {
  return <ParentCommunityPage />;
}
