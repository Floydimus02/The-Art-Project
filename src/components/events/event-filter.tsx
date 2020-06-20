import React from "react";
import { Row, Col, Tag } from "antd";
import { IFilterState } from "./events";
import { DateInput } from "../elements/inputs/date-input";
import { CustomTagProps } from "rc-select/lib/interface/generator";
import { Select, Option } from "../elements/inputs/select";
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
    <Sticky>
      {({ isSticky }) => (
        <div className={isSticky ? style.eventFilterSticky : style.eventFilter}>
          <Row justify="space-between">
            <Col
              xs={{ span: 24 }}
              md={{ span: 14, offset: 5 }}
              lg={{ span: 7, offset: 0 }}
              className={style.filterElement}
            >
              <Select
                placeholder="City"
                onChange={(value) => setFilters({ city: value })}
                value={city}
                showSearch
                allowClear
                size={isSticky ? "middle" : "large"}
              >
                {cities?.map((city) => (
                  <Option key={city.id} value={city.id}>
                    {city.value}
                  </Option>
                ))}
              </Select>
            </Col>
            <Col
              xs={{ span: 24 }}
              md={{ span: 14, offset: 5 }}
              lg={{ span: 7, offset: 0 }}
              className={style.filterElement}
            >
              <Select
                placeholder="Event Type"
                mode="multiple"
                tagRender={tagRender}
                onChange={(value) =>
                  setFilters({ eventType: value as string[] })
                }
                value={eventType}
                disabled={!city}
                size={isSticky ? "middle" : "large"}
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
              md={{ span: 14, offset: 5 }}
              lg={{ span: 7, offset: 0 }}
              className={style.filterElement}
            >
              <DateInput
                inputProps={{
                  size: isSticky ? "middle" : "large",
                }}
                disabled={!city}
                onChange={(dateRange) => setFilters({ dateRange })}
              />
            </Col>
          </Row>
        </div>
      )}
    </Sticky>
  );
};
