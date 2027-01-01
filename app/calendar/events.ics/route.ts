import { calendarEvents } from "@/lib/calendar/events";

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function formatIcsUtc(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function formatIcsDateOnly(isoDate: string): string {
  return isoDate.replace(/-/g, "");
}

/** iCalendar subscription feed generated from the real published MHIS events. */
export function GET() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Manaret Heliopolis International School//Community Calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:MHIS Community Calendar",
    "X-WR-TIMEZONE:Africa/Cairo",
  ];

  for (const event of calendarEvents) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${event.id}@mhischool.net`,
      "DTSTAMP:20261124T000000Z",
      event.allDay
        ? `DTSTART;VALUE=DATE:${formatIcsDateOnly(event.start)}`
        : `DTSTART:${formatIcsUtc(event.start)}`,
      event.allDay
        ? `DTEND;VALUE=DATE:${formatIcsDateOnly(event.end)}`
        : `DTEND:${formatIcsUtc(event.end)}`,
      `SUMMARY:${escapeIcsText(event.title)}`,
      "END:VEVENT",
    );
  }

  lines.push("END:VCALENDAR");

  return new Response(`${lines.join("\r\n")}\r\n`, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="mhis-community-calendar.ics"',
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
