import React from "react";
import { Row, Col, Tag } from "antd";
import { IFilterState } from "../../pages/Main";
import { DateInput } from "../elements/inputs/date-input";
import { CustomTagProps } from "rc-select/lib/interface/generator";
import { Select, Option } from "../elements/inputs/select";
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

const tagRender = (props: CustomTagProps) => {
  const { label, closable, onClose } = props;

  return (
    <Tag
      color={"#00bfa6"}
      closable={closable}
      onClose={onClose}
      style={{ marginRight: 3 }}
    >
      {label}
    </Tag>
  );
};

export const EventFilter = ({
  eventTypes,
  cities,
  filters: { eventType, city, dateRange },
  setFilters,
}: IEventFilterProps) => {
  return (
    <Row className={style.eventFilter}>
      <Col
        xs={{ span: 24 }}
        md={{ span: 12, offset: 1 }}
        lg={{ span: 7, offset: 0 }}
        className={style.filterElement}
      >
        <Select
          placeholder="City"
          onChange={(value) => setFilters({ city: value as string })}
          value={city}
          showSearch
          allowClear
        >
          {cities?.map((city) => (
            <Option key={city.id} value={city.value}>
              {city.value}
            </Option>
          ))}
        </Select>
      </Col>
      <Col
        xs={{ span: 24 }}
        md={{ span: 12, offset: 1 }}
        lg={{ span: 7, offset: 0 }}
        className={style.filterElement}
      >
        <Select
          placeholder="Event Type"
          mode="multiple"
          tagRender={tagRender}
          onChange={(value) => setFilters({ eventType: value as string[] })}
          value={eventType}
        >
          {eventTypes?.map((event) => (
            <Option key={event.id} value={event.value}>
              {event.value}
            </Option>
          ))}
        </Select>
      </Col>
      <Col
        xs={{ span: 24 }}
        md={{ span: 12, offset: 1 }}
        lg={{ span: 7, offset: 0 }}
        className={style.filterElement}
      >
        <DateInput onChange={(dateRange) => setFilters({ dateRange })} />
      </Col>
    </Row>
  );
};
