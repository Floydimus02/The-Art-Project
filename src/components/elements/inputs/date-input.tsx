import React, { useState, useCallback } from "react";
import "react-modern-calendar-datepicker/lib/DatePicker.css";
import DatePicker, { DayRange } from "react-modern-calendar-datepicker";
import { Button, Row, Col } from "antd";
import { Input } from "./input";
import { formatDate } from "../../../utils/date-functions";
import { CloseCircleFilled } from "@ant-design/icons";
const style = require("./date-input.module.scss");

export interface IDateInputProps {
  onChange: (dateRange: [Date | null, Date | null]) => void;
}

export const DateInput = ({ onChange }: IDateInputProps) => {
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
      }
      return (
        <Input
          ref={ref}
          value={
            formattedFromDate && formattedToDate
              ? `${formattedFromDate} - ${formattedToDate}`
              : undefined
          }
          placeholder="Select date"
          readOnly
        />
      );
    },
    [selectedDayRange.from, selectedDayRange.to]
  );

  const onDateChange = (value: DayRange) => {
    if (value.from && value.to) {
      onChange([
        new Date(value.from?.year, value.from?.month, value.from?.day),
        new Date(value.to?.year, value.to?.month, value.to?.day),
      ]);
    } else {
      onChange([null, null]);
    }
    setSelectedDayRange(value);
  };

  return (
    <Row style={{ flexWrap: "nowrap" }}>
      <Col flex={1}>
        <DatePicker
          wrapperClassName={style.width}
          value={selectedDayRange}
          renderInput={formatRange}
          onChange={onDateChange}
          colorPrimary="#00bfa6"
        />
      </Col>
      {selectedDayRange.from && selectedDayRange.to && (
        <Col>
          <Button
            onClick={() => onDateChange({ from: null, to: null })}
            style={{ padding: "5px", height: "100%" }}
            className={style.clearIcon}
            icon={
              <CloseCircleFilled style={{ color: "rgba(0, 0, 0, 0.25)" }} />
            }
          />
        </Col>
      )}
    </Row>
  );
};
