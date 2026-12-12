import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/experience/parent-community/");

export default function ParentCommunityRoute() {
  return <MainNavPage href="/experience/parent-community/" />;
}
