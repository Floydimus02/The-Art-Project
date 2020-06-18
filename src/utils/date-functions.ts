import { format, parse, isAfter, isBefore, isEqual } from "date-fns";

export const formatDate = (date: Date, formatString: string = "E, MMM dd") => {
  return format(date, formatString);
};

export const parseDate = (
  date: string,
  formatString: string = "dd-MM-yyyy"
) => {
  return parse(date, formatString, new Date());
};

export const isDateBetween = (
  date: Date,
  dateStart: Date,
  dateEnd: Date,
  inclusive = true
) => {
  return (
    (inclusive && (isEqual(date, dateStart) || isEqual(date, dateEnd))) ||
    (isAfter(date, dateStart) && isBefore(date, dateEnd))
  );
};
