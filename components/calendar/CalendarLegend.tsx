"use client";

import type { CalendarEvent } from "@/lib/calendar/events";
import { calendarColorGroups, colorGroupKey } from "@/lib/calendar/utils";

type CalendarLegendProps = {
  readonly events: readonly CalendarEvent[];
  readonly activeColors: readonly string[];
  readonly onToggleColor: (key: string) => void;
};

/** Interactive colour key reflecting the inline event colours in the MHIS calendar. */
export function CalendarLegend({ events, activeColors, onToggleColor }: CalendarLegendProps) {
  const allKeys = calendarColorGroups.map((group) => group.key);
  const isActive = (key: string) => activeColors.length === 0 || activeColors.includes(key);
  const counts = new Map<string, number>();
  for (const event of events) {
    const key = colorGroupKey(event.color);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return (
    <div
      id="calendar-legend"
      className="fsCalendarLegend"
      data-component="calendar-legend"
      data-calendar-ids="8,9,6,7,5"
      data-linked-element-ids="[17733]"
    >
      <h4>Calendar Legend</h4>
      <p className="mhis-calendar-legend__hint">
        Select a colour to show or hide those events ({events.length} published events).
      </p>
      <ul>
        {calendarColorGroups.map((group) => {
          const active = isActive(group.key);
          const count = counts.get(group.key) ?? 0;
          return (
            <li key={group.key}>
              <button
                type="button"
                className={`mhis-calendar-legend__item${active ? "" : " is-inactive"}`}
                aria-pressed={active}
                aria-label={`${group.label}, ${count} events`}
                title={group.description}
                onClick={() => onToggleColor(group.key)}
              >
                <span
                  className="fsElementEventColorIcon"
                  aria-hidden="true"
                  style={{
                    backgroundColor: group.color ?? "#ffffff",
                    border: group.color ? "none" : "1px solid #cfcfcf",
                  }}
                />
                <span className="mhis-calendar-legend__label">{group.label}</span>
                <span className="mhis-calendar-legend__count">{count}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {activeColors.length > 0 && activeColors.length < allKeys.length ? (
        <button
          type="button"
          className="mhis-calendar-legend__reset"
          onClick={() => onToggleColor("__reset__")}
        >
          Show all colours
        </button>
      ) : null}
    </div>
  );
}
