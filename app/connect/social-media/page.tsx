import { MainNavPage, mainNavMetadata } from "@/components/pages/MainNavPage";

export const metadata = mainNavMetadata("/connect/social-media/");

export default function SocialMediaRoute() {
  return <MainNavPage href="/connect/social-media/" />;
}
