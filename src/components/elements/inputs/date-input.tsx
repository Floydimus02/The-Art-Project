import React, { useState, useCallback } from "react";
import "react-modern-calendar-datepicker/lib/DatePicker.css";
import DatePicker, {
  DayRange,
  DatePickerProps,
  utils,
} from "react-modern-calendar-datepicker";
import { Input, InputProps } from "./input";
import { formatDate } from "../../../utils/date-functions";

import { ClassNames } from "@emotion/core";

const wrapperStyle = {
  width: "100%",
  zIndex: 0,
};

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

  const onDateChange = useCallback(
    (value: DayRange) => {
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
    },
    [onChange]
  );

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
          {...inputProps}
          ref={ref}
          value={
            formattedFromDate && formattedToDate
              ? `${formattedFromDate} - ${formattedToDate}`
              : ""
          }
          readOnly
          onClear={() => onDateChange({ from: null, to: null })}
        />
      );
    },
    [selectedDayRange.from, selectedDayRange.to, inputProps, onDateChange]
  );

  if (disabled) {
    return <Input {...inputProps} ref={inputProps?.ref as any} disabled />;
  }

  return (
    <ClassNames>
      {({ css }) => (
        <DatePicker
          wrapperClassName={css(wrapperStyle)}
          value={selectedDayRange}
          renderInput={formatRange}
          onChange={onDateChange}
          colorPrimary="#00bfa6"
          minimumDate={utils("en").getToday()}
          {...rest}
        />
      )}
    </ClassNames>
  );
};
