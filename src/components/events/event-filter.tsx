import React from "react";
import { Row, Select, Col, DatePicker } from "antd";
import { IFilterState } from "../../pages/Main";
const style = require("./event-filter.module.scss");

interface IKeyValue {
  id: string;
  value: string;
}

interface IEventFilterProps {
  eventTypes: IKeyValue[];
  cities: IKeyValue[];
  filters: IFilterState;
  setFilters: (filters: Partial<IFilterState>) => void;
}

export const EventFilter = ({
  eventTypes,
  cities,
  filters: { eventType, city, dateObject },
  setFilters,
}: IEventFilterProps) => (
  <Row justify="center" className={style.eventFilter}>
    <Col xs={{ span: 16 }} md={{ span: 6 }} lg={{ span: 5 }}>
      <Select
        placeholder="Event Type"
        mode="multiple"
        className={style.filterWidth}
        onChange={(value: string[]) => setFilters({ eventType: value })}
        value={eventType}
        size="large"
      >
        {eventTypes?.map((event) => (
          <Select.Option key={event.id} value={event.value}>
            {event.value}
          </Select.Option>
        ))}
      </Select>
    </Col>

    <Col xs={{ span: 16 }} md={{ span: 6, offset: 1 }} lg={{ span: 5 }}>
      <Select
        placeholder="City"
        className={style.filterWidth}
        onChange={(value: string) => setFilters({ city: value })}
        value={city}
        size="large"
        allowClear
      >
        {cities?.map((city) => (
          <Select.Option key={city.id} value={city.value}>
            {city.value}
          </Select.Option>
        ))}
      </Select>
    </Col>
    <Col xs={{ span: 16 }} md={{ span: 6, offset: 1 }} lg={{ span: 5 }}>
      <DatePicker
        className={style.filterWidth}
        format="DD-MM-yyyy"
        onChange={(date, datestring) =>
          setFilters({ date: datestring, dateObject: date })
        }
        size="large"
        value={dateObject}
      />
    </Col>
  </Row>
);
