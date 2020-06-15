import React, { useState, useCallback } from "react";
import "react-modern-calendar-datepicker/lib/DatePicker.css";
import DatePicker, { DayRange } from "react-modern-calendar-datepicker";
import { Input, Button, Row, Col } from "antd";
import { formatDate } from "../../utils/date-functions";
import { ClearOutlined, CloseCircleFilled } from "@ant-design/icons";
const style = require("./date-input.module.scss");

export const DateInput = () => {
  const [selectedDayRange, setSelectedDayRange] = useState<DayRange>({
    from: null,
    to: null,
  });

  const formatRange = useCallback(
    ({ ref }) => {
      let formattedFromDate, formattedToDate;
      if (selectedDayRange.from && selectedDayRange.to) {
        const fromDate = selectedDayRange.from;
        formattedFromDate = formatDate(
          new Date(fromDate.year, fromDate.month, fromDate.day)
        );
        const toDate = selectedDayRange.to;
        formattedToDate = formatDate(
          new Date(toDate.year, toDate.month, toDate.day)
        );
        return (
          <Input
            ref={ref}
            style={{
              fontSize: "12px",
              paddingTop: "10px",
              paddingBottom: "10px",
            }}
            value={`${formattedFromDate} - ${formattedToDate}`}
            placeholder="Select date"
            readOnly
          />
        );
      } else {
        return (
          <Input ref={ref} size="large" placeholder="Select date" readOnly />
        );
      }
    },
    [selectedDayRange.from, selectedDayRange.to]
  );

  return (
    <Row style={{ flexWrap: "nowrap" }}>
      <Col flex={1}>
        <DatePicker
          wrapperClassName={style.width}
          value={selectedDayRange}
          renderInput={formatRange}
          onChange={(value) => setSelectedDayRange(value as any)}
        />
      </Col>
      {selectedDayRange.from && selectedDayRange.to && (
        <Col>
          <Button
            onClick={() => setSelectedDayRange({ from: null, to: null })}
            style={{ padding: "5px", height: "100%" }}
            icon={<CloseCircleFilled />}
          />
        </Col>
      )}
    </Row>
  );
};
