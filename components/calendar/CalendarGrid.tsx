"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { CalendarEventCard } from "@/components/calendar/CalendarEventCard";
import { CalendarLegend } from "@/components/calendar/CalendarLegend";
import { CalendarSearch } from "@/components/calendar/CalendarSearch";
import { calendarSnapshot, type CalendarEvent } from "@/lib/calendar/events";
import {
  EMPTY_CALENDAR_FILTERS,
  addDays,
  addMonths,
  buildDayGrid,
  buildMonthGrid,
  buildWeekGrid,
  colorGroupKey,
  eventDateRangeLabel,
  filterCalendarEvents,
  formatEventTimeRange,
  formatLongDate,
  formatMonthYear,
  formatWeekRange,
  getEventsForCell,
  monthName,
  weekdayName,
  type CalendarCell,
  type CalendarFilters,
  type CalendarView,
} from "@/lib/calendar/utils";

type CalendarGridProps = {
  readonly events: readonly CalendarEvent[];
  readonly initialDate?: string;
};

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

function cairoToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function CalendarGrid({ events, initialDate = "2026-11-24" }: CalendarGridProps) {
  const [view, setView] = useState<CalendarView>("Month");
  const [anchor, setAnchor] = useState(initialDate);
  const [filters, setFilters] = useState<CalendarFilters>(EMPTY_CALENDAR_FILTERS);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [today, setToday] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const eventViewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setToday(cairoToday());
  }, []);

  useEffect(() => {
    if (!selectedEvent) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedEvent(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedEvent]);

  const filteredEvents = useMemo(() => filterCalendarEvents(events, filters), [events, filters]);
  const anchorParts = anchor.split("-").map(Number);
  const cells = useMemo<readonly CalendarCell[]>(() => {
    if (view === "Month") return buildMonthGrid(anchorParts[0] ?? 2026, (anchorParts[1] ?? 11) - 1);
    if (view === "Week") return buildWeekGrid(anchor);
    return buildDayGrid(anchor);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, anchor]);

  const prevDate = view === "Month" ? addMonths(anchor, -1) : view === "Week" ? addDays(anchor, -7) : addDays(anchor, -1);
  const nextDate = view === "Month" ? addMonths(anchor, 1) : view === "Week" ? addDays(anchor, 7) : addDays(anchor, 1);
  const browserLabel = view === "Month"
    ? formatMonthYear(anchorParts[0] ?? 2026, (anchorParts[1] ?? 11) - 1)
    : view === "Week"
      ? formatWeekRange(cells)
      : formatLongDate(anchor);
  const prevLabel = `Previous ${view}`;
  const nextLabel = `Next ${view}`;

  const navigate = useCallback((target: string) => {
    setAnchor(target);
    setSelectedDay(null);
    setSelectedEvent(null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("cal_date", target);
      window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}${url.hash}`);
    }
  }, []);

  const handleToggleColor = useCallback((key: string) => {
    setFilters((current) => {
      if (key === "__reset__") return { ...current, colors: [] };
      const allKeys = ["#049be5", "#000000", "#fdce0a", "none"];
      if (current.colors.length === 0) {
        return { ...current, colors: allKeys.filter((item) => item !== key) };
      }
      const next = current.colors.includes(key)
        ? current.colors.filter((item) => item !== key)
        : [...current.colors, key];
      return { ...current, colors: next.length === allKeys.length ? [] : next };
    });
  }, []);

  const handleSelectDay = useCallback((isoDate: string) => {
    setSelectedDay(isoDate);
    setSelectedEvent(null);
    window.setTimeout(() => {
      eventViewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }, []);

  const handleBackUp = useCallback(() => {
    setSelectedDay(null);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const selectedDayCell = selectedDay && view === "Month" ? cells.find((cell) => cell.date === selectedDay) : null;
  const selectedDayEvents = selectedDayCell ? getEventsForCell(filteredEvents, selectedDayCell, filters) : [];
  const hasEventsInSnapshot = filteredEvents.length > 0;

  return (
    <div
      id="calendar-grid"
      className="fsCalendar fsGrid fsItemCount_5 mhis-calendar"
      data-calendar-ids={calendarSnapshot.calendarIds.join(",")}
      data-calendars-feed-uuid={calendarSnapshot.calendarsFeedUuid}
      data-teams-feed-uuid={calendarSnapshot.teamsFeedUuid}
      data-new-calendar-style="true"
      data-trigger-element-ids="[17731]"
      data-linked-element-ids="[17733]"
      ref={gridRef}
    >
      <div className="fsElementContent">
        <div className="fsCalendarGridControlBar fsStyleAutoclear">
          <div className="fsDisplayNavigation">
            <div className="fsDisplayNavigationList" role="tablist" aria-label="Month, Week, or Day view selectors">
              {(["Month", "Week", "Day"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  className="fsDisplayButton"
                  role="tab"
                  data-view={option}
                  aria-selected={view === option}
                  onClick={() => {
                    setView(option);
                    setSelectedDay(null);
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="fsElementControls">
            <div className="fsAlertFeeds">
              <a
                className="fsRSSIcon mhis-calendar-subscribe"
                title="Subscribe to the MHIS calendar (iCalendar feed)"
                aria-label="Subscribe to the MHIS calendar"
                href="/calendar/events.ics"
              >
                <span className="fsStyleSROnly">Calendar Subscription Feed</span>
                <span aria-hidden="true">Subscribe</span>
              </a>
            </div>
          </div>

          <div className={`fsCalendarGridBrowser fsCalendar${view}Browser`}>
            <button
              type="button"
              aria-label={prevLabel}
              className="fsCalendarPrevMonth fsLeftArrow"
              value={prevDate}
              onClick={() => navigate(prevDate)}
            >
              {"<"}
            </button>
            <span>{browserLabel}</span>
            <button
              type="button"
              aria-label={nextLabel}
              className="fsCalendarNextMonth fsRightArrow"
              value={nextDate}
              onClick={() => navigate(nextDate)}
            >
              {">"}
            </button>
          </div>
        </div>

        {view === "Month" ? (
          <div
            className="fsNewModuleCalendarGrid fsCalendarEventGrid fsStyleAutoclear mhis-calendar-month"
            role="tabpanel"
            aria-label={`${browserLabel} calendar grid`}
          >
            <div className="fsCalendarWeekdays">
              {WEEKDAYS.map((day) => <span key={day}>{day}</span>)}
            </div>
            {Array.from({ length: 6 }, (_, rowIndex) => cells.slice(rowIndex * 7, rowIndex * 7 + 7)).map((rowCells) => {
              return (
                <div
                  key={rowCells[0].date}
                  className="fsCalendarRow mhis-calendar-row"
                >
                  {rowCells.map((cell) => {
                    const dayEvents = getEventsForCell(filteredEvents, cell, filters);
                    const visibleEvents = dayEvents.slice(0, 3);
                    const hiddenCount = dayEvents.length - visibleEvents.length;
                    return (
                      <div
                        key={cell.date}
                        className={[
                          "fsCalendarDaybox",
                          "mhis-calendar-daybox",
                          cell.inRange ? "" : "fsCalendarOutOfRange",
                          today === cell.date ? "fsCalendarToday" : "",
                          dayEvents.length > 0 ? "fsStateHasEvents" : "",
                          cell.weekday >= 5 ? "fsCalendarWeekendDayBox" : "",
                          selectedDay === cell.date ? "selected" : "",
                        ].filter(Boolean).join(" ")}
                        onClick={() => handleSelectDay(cell.date)}
                      >
                        <div
                          className="fsCalendarDate"
                          data-day={cell.day}
                          data-year={cell.year}
                          data-month={cell.month}
                        >
                          <span className="fsCalendarDay">{weekdayName(cell.weekday)},</span>
                          <span className="fsCalendarMonth">{monthName(cell.month)}</span>
                          {cell.day}
                        </div>
                        {visibleEvents.map((event) => (
                          <CalendarEventCard
                            key={event.id}
                            event={event}
                            onSelect={(selected) => {
                              setSelectedDay(null);
                              setSelectedEvent(selected);
                            }}
                          />
                        ))}
                        {hiddenCount > 0 ? (
                          <button
                            type="button"
                            className="mhis-calendar-month__more"
                            onClick={(clickEvent) => {
                              clickEvent.stopPropagation();
                              navigate(cell.date);
                              setView("Day");
                            }}
                          >
                            +{hiddenCount} more
                          </button>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ) : null}

        {view === "Week" ? (
          <div className="fsCalendarWeekGrid mhis-calendar-week" role="tabpanel" aria-label={`${browserLabel} week view`}>
            {cells.map((cell) => {
              const dayEvents = getEventsForCell(filteredEvents, cell, filters);
              return (
                <section key={cell.date} className="mhis-calendar-week__day">
                  <h3 className={today === cell.date ? "fsCalendarToday" : ""}>
                    <span>{weekdayName(cell.weekday)}</span>
                    <span>{monthName(cell.month)} {cell.day}</span>
                  </h3>
                  {dayEvents.length > 0 ? (
                    dayEvents.map((event) => (
                      <CalendarEventCard key={event.id} event={event} onSelect={setSelectedEvent} />
                    ))
                  ) : (
                    <p className="mhis-calendar-empty-day">No events</p>
                  )}
                </section>
              );
            })}
          </div>
        ) : null}

        {view === "Day" ? (
          <div
            className="fsCalendarDayView mhis-calendar-day"
            data-day={cells[0]?.day}
            data-year={cells[0]?.year}
            data-month={cells[0]?.month}
            role="tabpanel"
            aria-label={`${browserLabel} day view`}
          >
            <h3>{browserLabel}</h3>
            {getEventsForCell(filteredEvents, cells[0], filters).map((event) => (
              <CalendarEventCard key={event.id} event={event} onSelect={setSelectedEvent} />
            ))}
            {getEventsForCell(filteredEvents, cells[0], filters).length === 0 ? (
              <p className="mhis-calendar-empty-day">No events scheduled for this day.</p>
            ) : null}
          </div>
        ) : null}

        <div className="fsCalendarLegendWrap mhis-calendar-legend-wrap">
          <CalendarLegend
            events={events}
            activeColors={filters.colors}
            onToggleColor={handleToggleColor}
          />
        </div>

        {selectedDayCell ? (
          <div id="event-view" ref={eventViewRef} aria-live="polite">
            <button type="button" className="scroll-up" onClick={handleBackUp}>
              Back Up To Calendar
            </button>
            <div className="fsCalendarDaybox selected mhis-event-view__day">
              <div
                className="fsCalendarDate"
                data-day={selectedDayCell.day}
                data-year={selectedDayCell.year}
                data-month={selectedDayCell.month}
              >
                <span className="fsCalendarDay">{weekdayName(selectedDayCell.weekday)},</span>
                <span className="fsCalendarMonth">{monthName(selectedDayCell.month)}</span>
                {selectedDayCell.day}
              </div>
              {selectedDayEvents.length > 0 ? (
                selectedDayEvents.map((event) => (
                  <CalendarEventCard
                    key={event.id}
                    event={event}
                    onSelect={(selected) => setSelectedEvent(selected)}
                  />
                ))
              ) : (
                <p className="mhis-calendar-empty-day">No events scheduled for this day.</p>
              )}
            </div>
          </div>
        ) : null}
      </div>

      <CalendarSearch filters={filters} onSearch={setFilters} resultCount={filteredEvents.length} />

      {!hasEventsInSnapshot ? (
        <p className="mhis-calendar-note" role="status">
          No published events match the current filters.
        </p>
      ) : null}

      {selectedEvent ? (
        <div
          className="mhis-calendar-event-detail"
          role="dialog"
          aria-labelledby="mhis-calendar-event-title"
        >
          <div className="mhis-calendar-event-detail__body">
            <button
              type="button"
              className="mhis-calendar-event-detail__close"
              aria-label="Close event details"
              onClick={() => setSelectedEvent(null)}
            >
              ×
            </button>
            <h3 id="mhis-calendar-event-title">{selectedEvent.title}</h3>
            <p>{eventDateRangeLabel(selectedEvent)}</p>
            <p>{formatEventTimeRange(selectedEvent)}</p>
            {selectedEvent.color ? (
              <p className="mhis-calendar-event-detail__color">
                <span
                  className="fsElementEventColorIcon"
                  aria-hidden="true"
                  style={{ backgroundColor: selectedEvent.color }}
                />
                Calendar colour {colorGroupKey(selectedEvent.color)}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
