import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/learn/high-school/university-representative/");

export default function UniversityRepresentativeRoute() {
  return <MainNavPage href="/learn/high-school/university-representative/" />;
}
