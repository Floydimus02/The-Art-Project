import React, { useReducer } from "react";
import useSWR from "swr";
import { EventFilter } from "../components/events/event-filter";
import { EventResults } from "../components/events/event-results";
import moment, { Moment } from "moment";

export interface IFilterState {
  city: string | undefined;
  date: string;
  eventType: string[];
  dateObject: Moment | null;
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
      date: "",
      dateObject: null,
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
    if (state.date) {
      if (event.startdate && event.enddate) {
        const startDate = moment(event.startdate, "DD-MM-YYYY");
        const endDate = moment(event.enddate, "DD-MM-YYYY");
        return state.dateObject?.isBetween(startDate, endDate);
      } else if (event.startdate) {
        return event.startdate === state.date;
      } else {
        return false;
      }
    }
    return true;
  });

  return (
    <div style={{ maxWidth: "1080px", margin: "auto" }}>
      <EventFilter
        eventTypes={eventTypeData?.eventTypes}
        cities={cityData?.cities}
        filters={state}
        setFilters={setState}
      />

      <EventResults events={filteredEvents || []} />
    </div>
  );
};
