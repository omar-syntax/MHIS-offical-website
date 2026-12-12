import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/connect/news-stories/");

export default function SchoolNewsRoute() {
  return <MainNavPage href="/connect/news-stories/" />;
}
