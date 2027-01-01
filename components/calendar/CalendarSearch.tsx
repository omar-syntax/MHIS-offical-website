"use client";

import { useState, type FormEvent } from "react";

import type { CalendarFilters } from "@/lib/calendar/utils";

type CalendarSearchProps = {
  readonly filters: CalendarFilters;
  readonly onSearch: (filters: CalendarFilters) => void;
  readonly resultCount: number;
};

/** Keyword and date-range tools linked to the calendar grid (Finalsite element 17731). */
export function CalendarSearch({ filters, onSearch, resultCount }: CalendarSearchProps) {
  const [keyword, setKeyword] = useState(filters.keyword);
  const [rangeStart, setRangeStart] = useState(filters.rangeStart);
  const [rangeEnd, setRangeEnd] = useState(filters.rangeEnd);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch({ ...filters, keyword: keyword.trim(), rangeStart, rangeEnd });
  };

  const handleClear = () => {
    setKeyword("");
    setRangeStart("");
    setRangeEnd("");
    onSearch({ ...filters, keyword: "", rangeStart: "", rangeEnd: "" });
  };

  return (
    <section
      id="calendar-search"
      className="fsElement fsCalendarTools fsSearch fsToolsElement"
      data-linked-element-ids="[17733]"
      aria-labelledby="fsElementTitle_17731"
    >
      <header>
        <h2 className="fsElementTitle" id="fsElementTitle_17731">Calendar Search</h2>
      </header>
      <div className="fsElementContent">
        <form className="fsElementToolsSearch" onSubmit={handleSubmit}>
          <div className="fsElementToolsKeyword">
            <label htmlFor="fsElementToolsKeywordSearch-17731" className="fsFieldLabel fsStyleSROnly">
              Search
            </label>
            <input
              type="text"
              placeholder="Search events"
              className="fsStyleSearchField fsStyleDefaultField"
              id="fsElementToolsKeywordSearch-17731"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
            <button
              type="button"
              className="fsButtonClear"
              aria-label="Clear"
              onClick={handleClear}
            >
              <span>Clear</span>
            </button>
          </div>
          <div className="fsElementToolsDateRange">
            <div className="fsFieldLabel">Date Range</div>
            <div className="fsFieldContainer">
              <label htmlFor="fsElementToolsDateRangeStart-17731" className="fsFieldLabel fsStyleSROnly">
                Start date
              </label>
              <input
                type="date"
                className="fsElementToolsDateRangeStart fsStyleDefaultField"
                id="fsElementToolsDateRangeStart-17731"
                value={rangeStart}
                onChange={(event) => setRangeStart(event.target.value)}
              />
              <span className="fsSeparator"> - </span>
              <label htmlFor="fsElementToolsDateRangeEnd-17731" className="fsFieldLabel fsStyleSROnly">
                End date
              </label>
              <input
                type="date"
                className="fsElementToolsDateRangeEnd fsStyleDefaultField"
                id="fsElementToolsDateRangeEnd-17731"
                value={rangeEnd}
                onChange={(event) => setRangeEnd(event.target.value)}
              />
            </div>
          </div>
          <button type="submit" className="fsElementToolsSearchButton fsStyleUpdateButton">
            Search
          </button>
          <p className="mhis-calendar-search__status" aria-live="polite">
            {resultCount} {resultCount === 1 ? "event" : "events"} match the current filters.
          </p>
        </form>
      </div>
    </section>
  );
}
