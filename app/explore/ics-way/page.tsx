import { permanentRedirect } from "next/navigation";

export default function LegacyMissionVisionRoute() {
  permanentRedirect("/explore/our-values/");
}
