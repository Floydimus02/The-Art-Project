// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from "react";
import { IFilterState } from "./events";
import { DateInput } from "../elements/inputs/date-input";
import { Select, SelectOption } from "../elements/inputs/select";

/** @jsx jsx */
import { jsx, css } from "@emotion/core";
import { EventResourceBundle } from "./event-filter.rb";

interface IKeyValue {
  id: string;
  value: string;
}

interface IEventFilterProps {
  eventTypes: IKeyValue[];
  cities: any[];
  filters: IFilterState;
  setFilters: (filters: Partial<IFilterState>) => void;
}

const eventFilterStyle = css`
  margin: 0 auto;
`;

const filterElementStyle = css`
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
  transition: all 0.5s ease;
`;

export const EventFilter = ({
  eventTypes,
  cities,
  filters: { eventType, city, dateRange },
  setFilters,
}: IEventFilterProps) => {
  return (
    <div css={eventFilterStyle}>
      <div className="row">
        <div
          className="col-xs-12 col-sm-8 col-sm-offset-2 col-lg-offset-0 col-lg-4"
          css={filterElementStyle}
        >
          <Select
            isSearchable={false}
            options={cities?.map((city) => ({
              label: city.value,
              value: city.id,
            }))}
            value={city}
            isClearable={true}
            placeholder={EventResourceBundle.placeholders.city}
            onChange={(city) => {
              if (!Array.isArray(city)) {
                setFilters({ city: city as SelectOption });
              }
            }}
          />
        </div>
        <div
          className="col-xs-12 col-sm-8 col-sm-offset-2 col-lg-offset-0 col-lg-4"
          css={filterElementStyle}
        >
          <Select
            isSearchable={false}
            menuIsOpen={!city ? false : undefined}
            isDisabled={!city}
            options={eventTypes?.map((type) => ({
              label: type.value,
              value: type.id,
            }))}
            isMulti
            value={eventType}
            isClearable={true}
            placeholder={EventResourceBundle.placeholders.eventType}
            onChange={(type) => {
              setFilters({ eventType: (type as SelectOption[]) || [] });
            }}
          />
        </div>
        <div
          className="col-xs-12 col-sm-8 col-sm-offset-2 col-lg-offset-0 col-lg-4"
          css={filterElementStyle}
        >
          <DateInput
            disabled={!city}
            value={dateRange}
            inputProps={{ placeholder: EventResourceBundle.placeholders.date }}
            onChange={(dateRange) => setFilters({ dateRange })}
          />
        </div>
      </div>
    </div>
  );
};
