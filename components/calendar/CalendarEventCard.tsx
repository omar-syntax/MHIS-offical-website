"use client";

import type { CSSProperties } from "react";

import type { CalendarEvent } from "@/lib/calendar/events";
import { CALENDAR_BAR_HEIGHT, eventDateRangeLabel, formatEventTimeRange } from "@/lib/calendar/utils";

type CalendarEventCardProps = {
  readonly event: CalendarEvent;
  readonly onSelect: (event: CalendarEvent) => void;
};

/** A single event entry inside a day box, Week column, Day view or mobile #event-view. */
export function CalendarEventCard({ event, onSelect }: CalendarEventCardProps) {
  return (
    <button
      type="button"
      id={`event-${event.id}`}
      className="fsCalendarInfo fsCalendarDayViewEvent noBottomMargin fsCalendarEvent mhis-calendar-event-card"
      style={{ borderLeftColor: event.color ?? "#cfcfcf" }}
      data-occur-id={event.id}
      aria-label={`${event.title}, ${eventDateRangeLabel(event)}, ${formatEventTimeRange(event)}`}
      onClick={(clickEvent) => {
        clickEvent.stopPropagation();
        onSelect(event);
      }}
    >
      <span className="fsCalendarTitle fsCalendarEventLink">{event.title}</span>
      <span className="fsTimeRange">
        {event.allDay ? (
          <span className="fsAllDayEvent">All Day</span>
        ) : (
          formatEventTimeRange(event)
        )}
      </span>
    </button>
  );
}

type CalendarLongEventBarProps = {
  readonly event: CalendarEvent;
  readonly left: string;
  readonly width: string;
  readonly lane: number;
  readonly isStart: boolean;
  readonly isEnd: boolean;
  readonly onSelect: (event: CalendarEvent) => void;
};

/** Continuous multi-day / all-day bar spanning columns of a Month-view week row. */
export function CalendarLongEventBar({
  event,
  left,
  width,
  lane,
  isStart,
  isEnd,
  onSelect,
}: CalendarLongEventBarProps) {
  const style: CSSProperties = {
    left,
    width,
    top: `${lane * CALENDAR_BAR_HEIGHT}px`,
    ...(event.color ? { borderColor: event.color } : {}),
  };

  return (
    <button
      type="button"
      id={`event-${event.id}`}
      className={[
        "fsCalendarLongEvent",
        isStart ? "fsCalendarLongEventFirst" : "",
        isEnd ? "fsCalendarLongEventLast" : "",
        "mhis-calendar-long-event",
      ].filter(Boolean).join(" ")}
      style={style}
      data-occur-id={event.id}
      aria-label={`${event.title}, ${eventDateRangeLabel(event)}, All Day`}
      onClick={(clickEvent) => {
        clickEvent.stopPropagation();
        onSelect(event);
      }}
    >
      <span className="fsCalendarLongEventTitle fsCalendarEventLink">{event.title}</span>
    </button>
  );
}
