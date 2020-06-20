import { StickyContainer } from "react-sticky";
import { EventFilter } from "./event-filter";
import { EventResults } from "./event-results";
import React, { useReducer, memo } from "react";
import { isDateBetween } from "../../utils/date-functions";
import useSWR from "swr";

export interface IFilterState {
  city: string | undefined;
  eventType: string[];
  dateRange: [Date | null, Date | null];
}

export interface IEventProps {
  cities: any;
}

export const Events = memo(({ cities }: IEventProps) => {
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

  const { data, error } = useSWR(
    state.city ? `${state.city}_events.json` : null
  );
  if (error) {
    throw error;
  }

  const filteredEvents = data?.events.filter((event: any) => {
    if (state.city && event.city.id !== state.city) {
      return false;
    }
    if (state.eventType.length > 0) {
      if (!state.eventType.includes(event.eventtype)) {
        return false;
      }
    }
    if (state.dateRange[0] && state.dateRange[1]) {
      if (event.startDate && event.endDate) {
        const startDate = new Date(event.startDate);
        const endDate = new Date(event.endDate);
        return (
          isDateBetween(startDate, state.dateRange[0], state.dateRange[1]) ||
          isDateBetween(endDate, state.dateRange[0], state.dateRange[1])
        );
      } else if (event.startDate) {
        const startDate = new Date(event.startDate);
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
    <StickyContainer>
      <EventFilter
        eventTypes={
          state.city &&
          cities.filter((city: any) => city.id === state.city)[0].eventTypes
        }
        cities={cities}
        filters={state}
        setFilters={setState}
      />
      <div style={{ marginTop: "1rem" }}>
        <EventResults
          loading={!!state.city && !data}
          events={filteredEvents || []}
          nofilters={
            state.eventType.length === 0 && !state.city && !state.dateRange[0]
          }
        />
      </div>
    </StickyContainer>
  );
});
