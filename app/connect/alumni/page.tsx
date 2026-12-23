import { AlumniPage } from "@/components/pages/AlumniPage";
import { mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/connect/alumni/");

export default function AlumniRoute() {
  return <AlumniPage />;
}
