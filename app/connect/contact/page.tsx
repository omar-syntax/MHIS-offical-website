import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/connect/contact/");

export default function ContactRoute() {
  return <MainNavPage href="/connect/contact/" />;
}
