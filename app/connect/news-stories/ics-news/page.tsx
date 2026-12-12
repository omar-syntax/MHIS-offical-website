import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/connect/news-stories/ics-news/");

export default function MhisNewsRoute() {
  return <MainNavPage href="/connect/news-stories/ics-news/" />;
}
