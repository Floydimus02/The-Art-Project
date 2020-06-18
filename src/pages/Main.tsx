import React, { useReducer } from "react";
import useSWR from "swr";
import { EventFilter } from "../components/events/event-filter";
import { EventResults } from "../components/events/event-results";
import { parseDate, isDateBetween } from "../utils/date-functions";

export interface IFilterState {
  city: string | undefined;
  eventType: string[];
  dateRange: [Date | null, Date | null];
}

export const Main = () => {
  const [state, setState] = useReducer(
    (oldState: IFilterState, newState: Partial<IFilterState>) => ({
      ...oldState,
      ...newState,
    }),
    {
      city: undefined,
      eventType: [],
      dateRange: [null, null],
    }
  );
  const { data: eventData, error: eventError } = useSWR<{ events: any[] }>(
    "events.json"
  );
  const { data: eventTypeData, error: eventTypeError } = useSWR(
    "eventTypes.json"
  );
  const { data: cityData, error: cityError } = useSWR("cities.json");
  if (eventError || eventTypeError || cityError) {
    throw eventError || eventTypeError || cityError;
  }

  const filteredEvents = eventData?.events?.filter((event) => {
    if (state.eventType.length > 0) {
      if (!state.eventType.includes(event.eventtype)) {
        return false;
      }
    }
    if (state.city && event.city !== state.city) {
      return false;
    }
    if (state.dateRange[0] && state.dateRange[1]) {
      if (event.startdate && event.enddate) {
        const startDate = parseDate(event.startdate);
        const endDate = parseDate(event.enddate);
        return (
          isDateBetween(startDate, state.dateRange[0], state.dateRange[1]) ||
          isDateBetween(endDate, state.dateRange[0], state.dateRange[1])
        );
      } else if (event.startdate) {
        const startDate = parseDate(event.startdate);
        return isDateBetween(startDate, state.dateRange[0], state.dateRange[1]);
      } else {
        return false;
      }
    }
    if (state.eventType.length === 0 && !state.city && !state.dateRange[0]) {
      return false;
    }
    return true;
  });

  return (
    <div
      style={{
        maxWidth: "1080px",
        margin: "auto",
        padding: "0 1rem",
        transition: "0.4s all ease",
      }}
    >
      <EventFilter
        eventTypes={eventTypeData?.eventTypes}
        cities={cityData?.cities}
        filters={state}
        setFilters={setState}
      />
      <div style={{ marginTop: "1rem" }}>
        <EventResults
          events={filteredEvents || []}
          nofilters={
            state.eventType.length === 0 && !state.city && !state.dateRange[0]
          }
        />
      </div>
    </div>
  );
};
