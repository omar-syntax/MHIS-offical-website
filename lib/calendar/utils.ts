import type { CalendarEvent } from "@/lib/calendar/events";

export type CalendarView = "Month" | "Week" | "Day";

export type CalendarCell = {
  /** ISO calendar date, e.g. "2026-11-24". */
  readonly date: string;
  /** 1-based day of month. */
  readonly day: number;
  /** 0-indexed month, matching Finalsite `data-month`. */
  readonly month: number;
  readonly year: number;
  /** Monday = 0 ... Sunday = 6. */
  readonly weekday: number;
  /** False for the leading/trailing days of the 42-day month grid. */
  readonly inRange: boolean;
};

export type CalendarFilters = {
  readonly keyword: string;
  readonly rangeStart: string;
  readonly rangeEnd: string;
  /** Empty means no colour filter; otherwise only listed keys are shown. */
  readonly colors: readonly string[];
};

/** Height in pixels of one multi-day bar lane in the Month grid. */
export const CALENDAR_BAR_HEIGHT = 28;

export const EMPTY_CALENDAR_FILTERS: CalendarFilters = {
  keyword: "",
  rangeStart: "",
  rangeEnd: "",
  colors: [],
};

export type CalendarColorGroup = {
  readonly key: string;
  readonly color: string | null;
  readonly label: string;
  readonly description: string;
};

/**
 * Colour groups are derived strictly from the inline border colours and event
 * titles present in the Finalsite calendar snapshot. No category names from
 * Finalsite were available locally, so labels describe the published events.
 */
export const calendarColorGroups: readonly CalendarColorGroup[] = [
  {
    key: "#049be5",
    color: "#049be5",
    label: "Athletics & ASA dates",
    description: "ISSAAA Track and Field, athletics season dates, ASA registration and Rugby Invitational",
  },
  {
    key: "#000000",
    color: "#000000",
    label: "Exams, conferences & holidays",
    description: "SAT Exam, SSATB Exam, MUN Conference, Library Week and Holiday - No School",
  },
  {
    key: "#fdce0a",
    color: "#fdce0a",
    label: "ES Library Week & Festival of Movement",
    description: "ES Library Week and Festival of Movement",
  },
  {
    key: "none",
    color: null,
    label: "Other community events",
    description: "Timed events without an inline calendar colour",
  },
];

const MS_PER_DAY = 86_400_000;
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;
const WEEKDAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export function parseIsoDate(value: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (month < 0 || month > 11 || day < 1 || day > 31) return null;
  const check = new Date(Date.UTC(year, month, day));
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month || check.getUTCDate() !== day) {
    return null;
  }
  return { year, month, day };
}

export function toIsoDate(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, "0")}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function dayNumber(isoDate: string): number {
  const parts = parseIsoDate(isoDate);
  if (!parts) return 0;
  return Math.floor(Date.UTC(parts.year, parts.month, parts.day) / MS_PER_DAY);
}

export function addDays(isoDate: string, delta: number): string {
  const parts = parseIsoDate(isoDate);
  if (!parts) return isoDate;
  const date = new Date((dayNumber(isoDate) + delta) * MS_PER_DAY);
  return toIsoDate(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

export function addMonths(isoDate: string, delta: number): string {
  const parts = parseIsoDate(isoDate);
  if (!parts) return isoDate;
  const targetMonth = parts.month + delta;
  const targetYear = parts.year + Math.floor(targetMonth / 12);
  const normalizedMonth = ((targetMonth % 12) + 12) % 12;
  const lastDay = new Date(Date.UTC(targetYear, normalizedMonth + 1, 0)).getUTCDate();
  return toIsoDate(targetYear, normalizedMonth, Math.min(parts.day, lastDay));
}

export function makeCell(isoDate: string, inRange = true): CalendarCell {
  const parts = parseIsoDate(isoDate);
  if (!parts) throw new Error(`Invalid ISO date: ${isoDate}`);
  const weekday = (new Date(Date.UTC(parts.year, parts.month, parts.day)).getUTCDay() + 6) % 7;
  return {
    date: isoDate,
    day: parts.day,
    month: parts.month,
    year: parts.year,
    weekday,
    inRange,
  };
}

/** Monday-to-Sunday grid of exactly 42 day boxes (6 rows × 7 columns). */
export function buildMonthGrid(year: number, month: number): readonly CalendarCell[] {
  const firstOfMonth = toIsoDate(year, month, 1);
  const leadingDays = makeCell(firstOfMonth).weekday;
  const gridStart = addDays(firstOfMonth, -leadingDays);
  return Array.from({ length: 42 }, (_, index) => {
    const date = addDays(gridStart, index);
    return makeCell(date, date.slice(0, 7) === firstOfMonth.slice(0, 7));
  });
}

export function buildWeekGrid(isoDate: string): readonly CalendarCell[] {
  const monday = addDays(isoDate, -makeCell(isoDate).weekday);
  return Array.from({ length: 7 }, (_, index) => makeCell(addDays(monday, index)));
}

export function buildDayGrid(isoDate: string): readonly CalendarCell[] {
  return [makeCell(isoDate)];
}

/** Timed events already use Cairo local time (+03:00) in `<time datetime>`. */
export function eventStartDate(event: CalendarEvent): string {
  return event.start.slice(0, 10);
}

/** End date is exclusive for all-day events (matching Finalsite multi-day bars). */
export function eventEndDateExclusive(event: CalendarEvent): string {
  return event.allDay ? event.end.slice(0, 10) : addDays(event.end.slice(0, 10), 1);
}

export function eventCoversDate(event: CalendarEvent, isoDate: string): boolean {
  const target = dayNumber(isoDate);
  return target >= dayNumber(eventStartDate(event)) && target < dayNumber(eventEndDateExclusive(event));
}

export function eventDateRangeLabel(event: CalendarEvent): string {
  const start = eventStartDate(event);
  const exclusiveEnd = eventEndDateExclusive(event);
  const lastDay = addDays(exclusiveEnd, -1);
  return start === lastDay ? formatLongDate(start) : `${formatLongDate(start)} – ${formatLongDate(lastDay)}`;
}

function formatClock(datetime: string): string {
  const match = /T(\d{2}):(\d{2})/.exec(datetime);
  if (!match) return "";
  const hour24 = Number(match[1]);
  const minute = match[2];
  const meridian = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;
  return `${hour12}:${minute} ${meridian}`;
}

export function formatEventTimeRange(event: CalendarEvent): string {
  if (event.allDay) return "All Day";
  const start = formatClock(event.start);
  const end = formatClock(event.end);
  return start && end ? `${start} - ${end}` : start || end || "All Day";
}

export function formatLongDate(isoDate: string): string {
  const parts = parseIsoDate(isoDate);
  if (!parts) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(parts.year, parts.month, parts.day)));
}

export function formatMonthYear(year: number, month: number): string {
  return `${MONTH_NAMES[month]} ${year}`;
}

export function formatWeekRange(cells: readonly CalendarCell[]): string {
  if (cells.length === 0) return "";
  const first = cells[0];
  const last = cells[cells.length - 1];
  if (first.year === last.year && first.month === last.month) {
    return `${MONTH_NAMES[first.month]} ${first.day} – ${last.day}, ${last.year}`;
  }
  if (first.year === last.year) {
    return `${MONTH_NAMES[first.month]} ${first.day} – ${MONTH_NAMES[last.month]} ${last.day}, ${last.year}`;
  }
  return `${MONTH_NAMES[first.month]} ${first.day}, ${first.year} – ${MONTH_NAMES[last.month]} ${last.day}, ${last.year}`;
}

export function weekdayName(weekday: number): string {
  return WEEKDAY_NAMES[weekday] ?? "";
}

export function monthName(month: number): string {
  return MONTH_NAMES[month] ?? "";
}

export function colorGroupKey(color: string | null): string {
  return color ?? "none";
}

export function getEventsForCell(
  events: readonly CalendarEvent[],
  cell: CalendarCell,
  filters: CalendarFilters = EMPTY_CALENDAR_FILTERS,
): readonly CalendarEvent[] {
  return events
    .filter((event) => eventCoversDate(event, cell.date))
    .filter((event) => filters.colors.length === 0 || filters.colors.includes(colorGroupKey(event.color)))
    .sort((a, b) => {
      if (a.allDay !== b.allDay) return a.allDay ? -1 : 1;
      return a.start.localeCompare(b.start) || a.title.localeCompare(b.title);
    });
}

export function filterCalendarEvents(
  events: readonly CalendarEvent[],
  filters: CalendarFilters,
): readonly CalendarEvent[] {
  const keyword = filters.keyword.trim().toLowerCase();
  const start = parseIsoDate(filters.rangeStart) ? filters.rangeStart : "";
  const end = parseIsoDate(filters.rangeEnd) ? filters.rangeEnd : "";

  return events.filter((event) => {
    if (keyword && !event.title.toLowerCase().includes(keyword)) return false;
    if (filters.colors.length > 0 && !filters.colors.includes(colorGroupKey(event.color))) return false;
    if (start && dayNumber(eventEndDateExclusive(event)) <= dayNumber(start)) return false;
    if (end && dayNumber(eventStartDate(event)) > dayNumber(end)) return false;
    return true;
  });
}
