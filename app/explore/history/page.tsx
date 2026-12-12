import { HistoryPage } from "@/components/pages/HistoryPage";
import { mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/explore/history/");

export default function HistoryRoute() {
  return <HistoryPage />;
}
