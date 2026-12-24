// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

import { addDays } from "date-fns";
import { formatDate, getFormattedMonth } from "../utils/date-functions";

// Written without a time zone, so it is read back as the viewer's local date
const fromToday = (days: number) =>
  formatDate(addDays(new Date(), days), "yyyy-MM-dd'T'00:00:00");

/**
 * Demo events store days from today instead of dates: -14 is two weeks ago,
 * 0 is today, 21 is three weeks ahead. Data with real dates passes through.
 */
export const withDemoDates = (data: any) => {
  if (!Array.isArray(data?.events)) {
    return data;
  }
  return {
    ...data,
    events: data.events.map((event: any) => {
      if (typeof event.startsInDays !== "number") {
        return event;
      }
      const { startsInDays, endsInDays, ...rest } = event;
      const dated = {
        ...rest,
        startDate: fromToday(startsInDays),
        ...(typeof endsInDays === "number" && {
          endDate: fromToday(endsInDays),
        }),
      };
      return { ...dated, month: getFormattedMonth(dated) };
    }),
  };
};
