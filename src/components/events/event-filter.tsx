import React from "react";
import { IFilterState } from "./events";
import { DateInput } from "../elements/inputs/date-input";
import { Select, SelectOption } from "../elements/inputs/select2";
import { Sticky } from "react-sticky";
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
    <Sticky>
      {({ isSticky }) => (
        <div className={isSticky ? style.eventFilterSticky : style.eventFilter}>
          <div className="row">
            <div
              className={`col-xs-12 col-sm-6 col-sm-offset-3 col-md-8 col-md-offset-2 col-lg-4 ${style.filterElement}`}
            >
              <Select
                options={cities?.map((city) => ({
                  label: city.value,
                  value: city.id,
                }))}
                isClearable={true}
                onChange={(city) => {
                  if (!Array.isArray(city)) {
                    setFilters({ city: city as SelectOption });
                  }
                }}
              />
            </div>
            <div
              className={`col-xs-12 col-sm-6 col-sm-offset-3 col-md-8 col-md-offset-2 col-lg-4 ${style.filterElement}`}
            >
              <Select
                options={eventTypes?.map((type) => ({
                  label: type.value,
                  value: type.id,
                }))}
                isMulti
                isClearable={true}
                onChange={(type) => {
                  setFilters({ eventType: (type as SelectOption[]) || [] });
                }}
              />
            </div>
            <div
              className={`col-xs-12 col-sm-6 col-sm-offset-3 col-md-8 col-md-offset-2 col-lg-4 ${style.filterElement}`}
            >
              <DateInput
                disabled={!city}
                onChange={(dateRange) => setFilters({ dateRange })}
              />
            </div>
          </div>
        </div>
      )}
    </Sticky>
  );
};
