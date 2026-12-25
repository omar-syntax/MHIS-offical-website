import { permanentRedirect } from "next/navigation";

export default function LegacySchoolNewsRoute() {
  permanentRedirect("/connect/news-stories/school-news/");
}
