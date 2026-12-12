import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/join/admissions/tuition/");

export default function TuitionRoute() {
  return <MainNavPage href="/join/admissions/tuition/" />;
}
