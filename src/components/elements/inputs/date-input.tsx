// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import React, { useCallback, useContext } from "react";
import "react-modern-calendar-datepicker/lib/DatePicker.css";
import DatePicker, {
  DayRange,
  DatePickerProps,
  utils,
  DayValue,
} from "react-modern-calendar-datepicker";
import { Input, InputProps } from "./input";
import { formatDate } from "../../../utils/date-functions";
import { ClassNames, css } from "@emotion/core";
import { ThemeContext } from "../../../theme/provider/theme-provider";

const wrapperStyle = css`
  width: 100%;
  z-index: 0 !important;
`;

export interface IDateInputProps
  extends Omit<DatePickerProps<DayRange>, "onChange" | "value"> {
  inputProps?: Partial<InputProps>;
  onChange: (dateRange: [Date | null, Date | null]) => void;
  disabled?: boolean;
  value: [Date | null, Date | null];
}

const getDates = (dates: [Date | null, Date | null]): DayRange => {
  const firstDate: DayValue = dates[0]
    ? {
        year: dates[0].getFullYear(),
        month: dates[0].getMonth() + 1,
        day: dates[0].getDate(),
      }
    : null;

  const secondDate: DayValue = dates[1]
    ? {
        year: dates[1].getFullYear(),
        month: dates[1].getMonth() + 1,
        day: dates[1].getDate(),
      }
    : null;

  return {
    from: firstDate,
    to: secondDate,
  };
};

export const DateInput = ({
  onChange,
  disabled,
  inputProps,
  value,
  ...rest
}: IDateInputProps) => {
  const {
    theme: { colors },
  } = useContext(ThemeContext);
  const onDateChange = useCallback(
    (value: DayRange) => {
      const date: [Date | null, Date | null] = [null, null];
      if (value.from) {
        value.from.month -= 1;
        date[0] = new Date(
          value.from?.year,
          value.from?.month,
          value.from?.day
        );
      }
      if (value.to) {
        value.to.month -= 1;
        date[1] = new Date(value.to?.year, value.to?.month, value.to?.day);
      }

      onChange(date);
    },
    [onChange]
  );

  const formatRange = useCallback(
    ({ ref }) => {
      let formattedFromDate, formattedToDate;
      if (value && value[0] && value[1]) {
        formattedFromDate = formatDate(value[0]);
        formattedToDate = formatDate(value[1]);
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
    [inputProps, onDateChange, value]
  );

  if (disabled) {
    return (
      <Input {...inputProps} ref={inputProps?.ref as any} disabled readOnly />
    );
  }

  return (
    <ClassNames>
      {({ css }) => (
        <DatePicker
          wrapperClassName={css(wrapperStyle)}
          value={getDates(value)}
          renderInput={formatRange}
          onChange={onDateChange}
          colorPrimary={colors.primary}
          colorPrimaryLight={colors.primaryLight}
          minimumDate={utils("en").getToday()}
          {...rest}
        />
      )}
    </ClassNames>
  );
};
