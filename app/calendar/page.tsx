import { CalendarGrid } from "@/components/calendar/CalendarGrid";
import { CalendarEventsJsonLd, PageJsonLd } from "@/components/seo/StructuredData";
import { calendarEvents } from "@/lib/calendar/events";
import { parseIsoDate } from "@/lib/calendar/utils";
import { getRouteMetadata } from "@/lib/seo/routes";

export const metadata = getRouteMetadata("/calendar/");

type CalendarPageProps = {
  readonly searchParams: Promise<{ cal_date?: string | string[] }>;
};

export default async function CalendarPage({ searchParams }: CalendarPageProps) {
  const params = await searchParams;
  const rawDate = Array.isArray(params.cal_date) ? params.cal_date[0] : params.cal_date;
  const initialDate = rawDate && parseIsoDate(rawDate) ? rawDate : "2026-11-24";

  return (
    <main className="page-content calendar-page">
      <h1 className="page-title">Calendar</h1>
      <PageJsonLd path="/calendar/" />
      <CalendarEventsJsonLd />
      <ul className="calendar-page__intro">
        <li>
          <a href="/docs/2026-2027-community-calendar.pdf" target="_blank" rel="noopener noreferrer">
            2026-2027 Community Calendar
          </a>{" "}
          (one-page PDF, published August 2026)
        </li>
        <li>
          <a href="/calendar/events.ics">
            How to subscribe to the MHIS calendar on your phone
          </a>{" "}
          (iCalendar subscription feed)
        </li>
      </ul>
      <CalendarGrid events={calendarEvents} initialDate={initialDate} />
    </main>
  );
}
