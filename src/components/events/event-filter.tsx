import React from "react";
import { IFilterState } from "./events";
import { DateInput } from "../elements/inputs/date-input";
import { Select, SelectOption } from "../elements/inputs/select";
const style = require("./event-filter.module.scss");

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

export const EventFilter = ({
  eventTypes,
  cities,
  filters: { eventType, city, dateRange },
  setFilters,
}: IEventFilterProps) => {
  return (
    <div className={style.eventFilter}>
      <div className="row">
        <div
          className={`col-xs-12 col-sm-8 col-sm-offset-2 col-lg-offset-0 col-lg-4 ${style.filterElement}`}
        >
          <Select
            options={cities?.map((city) => ({
              label: city.value,
              value: city.id,
            }))}
            isClearable={true}
            placeholder="Where are you now ?"
            onChange={(city) => {
              if (!Array.isArray(city)) {
                setFilters({ city: city as SelectOption });
              }
            }}
          />
        </div>
        <div
          className={`col-xs-12 col-sm-8 col-sm-offset-2 col-lg-offset-0 col-lg-4 ${style.filterElement}`}
        >
          <Select
            isDisabled={!city}
            options={eventTypes?.map((type) => ({
              label: type.value,
              value: type.id,
            }))}
            isMulti
            isClearable={true}
            placeholder="What interests you ?"
            onChange={(type) => {
              setFilters({ eventType: (type as SelectOption[]) || [] });
            }}
          />
        </div>
        <div
          className={`col-xs-12 col-sm-8 col-sm-offset-2 col-lg-offset-0 col-lg-4 ${style.filterElement}`}
        >
          <DateInput
            disabled={!city}
            inputProps={{ placeholder: "When are you free?" }}
            onChange={(dateRange) => setFilters({ dateRange })}
          />
        </div>
      </div>
    </div>
  );
};
