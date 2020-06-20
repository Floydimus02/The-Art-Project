import React, { useState, useCallback } from "react";
import "react-modern-calendar-datepicker/lib/DatePicker.css";
import DatePicker, {
  DayRange,
  DatePickerProps,
  utils,
} from "react-modern-calendar-datepicker";
import { Button, Row, Col } from "antd";
import { Input } from "./input";
import { formatDate } from "../../../utils/date-functions";
import { CloseCircleFilled } from "@ant-design/icons";
import { InputProps } from "antd/lib/input";

const style = require("./date-input.module.scss");

export interface IDateInputProps
  extends Omit<DatePickerProps<DayRange>, "onChange" | "value"> {
  inputProps?: Partial<InputProps>;
  onChange: (dateRange: [Date | null, Date | null]) => void;
  disabled?: boolean;
}

export const DateInput = ({
  onChange,
  disabled,
  inputProps,
  ...rest
}: IDateInputProps) => {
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
          {...inputProps}
        />
      );
    },
    [selectedDayRange.from, selectedDayRange.to, inputProps]
  );

  const onDateChange = (value: DayRange) => {
    console.log(value.from?.year);
    if (value.from && value.to) {
      value.from.month -= 1;
      value.to.month -= 1;
      onChange([
        new Date(value.from?.year, value.from?.month, value.from?.day),
        new Date(value.to?.year, value.to?.month, value.to?.day),
      ]);
    } else {
      onChange([null, null]);
    }
    setSelectedDayRange(value);
  };

  if (disabled) {
    return <Input placeholder="Select date" disabled />;
  }

  return (
    <Row style={{ flexWrap: "nowrap" }}>
      <Col flex={1}>
        <DatePicker
          wrapperClassName={style.width}
          value={selectedDayRange}
          renderInput={formatRange}
          onChange={onDateChange}
          colorPrimary="#00bfa6"
          minimumDate={utils("en").getToday()}
          {...rest}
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
