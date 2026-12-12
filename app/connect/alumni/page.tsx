import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/connect/alumni/");

export default function AlumniRoute() {
  return <MainNavPage href="/connect/alumni/" />;
}
